import type { Request } from 'express'
import type { Brand, Category, FacetOption, Paginated, Product, ProductDetail, ProductFacets, ProductQuery, ProductSort } from '../types'
import { brands, categories, products } from './data'
import { BadRequestError } from './http'

const SORTS: readonly ProductSort[] = ['recommended', 'price-asc', 'price-desc', 'rating']
const MAX_PAGE_SIZE = 60

const categoryById = new Map(categories.map(item => [item.id, item]))
const brandById = new Map(brands.map(item => [item.id, item]))

/** Büyük/küçük harf ve Türkçe karakter farkını yok sayar: "Şampuan" = "sampuan" */
export function normalize(text: string): string {
  return text.toLocaleLowerCase('tr').replaceAll('ı', 'i').normalize('NFD').replace(/\p{M}/gu, '')
}

const searchText = new Map(products.map(product => [
  product.id,
  normalize([product.name, brandById.get(product.brandId)?.name, categoryById.get(product.categoryId)?.name].join(' ')),
]))

function text(req: Request, name: string): string | undefined {
  const value = req.query[name]
  if (value === undefined || value === '') return undefined
  if (typeof value !== 'string') throw new BadRequestError(`"${name}" bir kez gönderilmeli.`)
  return value
}

function integer(req: Request, name: string, min: number): number | undefined {
  const value = text(req, name)
  if (value === undefined) return undefined
  if (!/^\d+$/.test(value) || Number(value) < min) {
    throw new BadRequestError(`"${name}" ${min} veya daha büyük bir tam sayı olmalı.`)
  }
  return Number(value)
}

export function parseQuery(req: Request): ProductQuery {
  const sort = text(req, 'sort')
  if (sort !== undefined && !SORTS.some(item => item === sort)) {
    throw new BadRequestError(`"sort" şunlardan biri olmalı: ${SORTS.join(', ')}`)
  }
  return {
    q: text(req, 'q'),
    ids: text(req, 'ids'),
    category: text(req, 'category'),
    brand: text(req, 'brand'),
    minPrice: integer(req, 'minPrice', 0),
    maxPrice: integer(req, 'maxPrice', 0),
    sort: SORTS.find(item => item === sort),
    page: integer(req, 'page', 1),
    pageSize: integer(req, 'pageSize', 1),
  }
}

/** Kategori ve markada virgülle birden çok değer verilebilir: ?brand=lykd,beaulis */
export function filterProducts(query: ProductQuery): Product[] {
  const words = normalize(query.q ?? '').split(/\s+/).filter(Boolean)
  const ids = query.ids === undefined ? null : new Set(query.ids.split(','))
  const categorySlugs = query.category?.split(',')
  const brandSlugs = query.brand?.split(',')
  const categoryIds = categorySlugs && new Set(categories.filter(item => categorySlugs.includes(item.slug)).map(item => item.id))
  const brandIds = brandSlugs && new Set(brands.filter(item => brandSlugs.includes(item.slug)).map(item => item.id))

  return products.filter((product) => {
    if (ids && !ids.has(product.id)) return false
    const parentId = categoryById.get(product.categoryId)?.parentId
    if (categoryIds && !categoryIds.has(product.categoryId) && !(parentId && categoryIds.has(parentId))) return false
    if (brandIds && !brandIds.has(product.brandId)) return false
    if (query.minPrice !== undefined && product.price < query.minPrice) return false
    if (query.maxPrice !== undefined && product.price > query.maxPrice) return false
    const haystack = searchText.get(product.id) ?? ''
    return words.every(word => haystack.includes(word))
  })
}

const COMPARE: Record<ProductSort, (a: Product, b: Product) => number> = {
  'recommended': () => 0,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  'rating': (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
}

export function listProducts(query: ProductQuery): Paginated<Product> {
  const sorted = filterProducts(query).sort(COMPARE[query.sort ?? 'recommended'])
  const page = query.page ?? 1
  const pageSize = Math.min(query.pageSize ?? 24, MAX_PAGE_SIZE)
  return {
    items: sorted.slice((page - 1) * pageSize, page * pageSize),
    meta: { page, pageSize, totalItems: sorted.length, totalPages: Math.ceil(sorted.length / pageSize) },
  }
}

function count(items: Product[], entries: (Category | Brand)[], key: 'categoryId' | 'brandId'): FacetOption[] {
  return entries
    .map(entry => ({ slug: entry.slug, name: entry.name, count: items.filter(item => item[key] === entry.id).length }))
    .filter(option => option.count > 0)
    .sort((a, b) => b.count - a.count)
}

export function getFacets(query: ProductQuery): ProductFacets {
  const items = filterProducts(query)
  const itemPrices = items.map(item => item.price)
  return {
    // Ana kategori seçeneği alt kategorileri de kapsadığı için sayısı yanıltıcı olur.
    categories: count(items, categories.filter(item => item.parentId !== null), 'categoryId'),
    brands: count(items, brands, 'brandId'),
    minPrice: itemPrices.length ? Math.min(...itemPrices) : 0,
    maxPrice: itemPrices.length ? Math.max(...itemPrices) : 0,
  }
}

export function toDetail(product: Product): ProductDetail {
  const category = categoryById.get(product.categoryId)
  const brand = brandById.get(product.brandId)
  if (!category || !brand) throw new Error(`Ürün verisi eksik: ${product.id}`)
  return {
    ...product,
    category,
    parentCategory: category.parentId ? categoryById.get(category.parentId) ?? null : null,
    brand,
  }
}

/** Önce aynı alt kategori, sonra aynı ana kategori. */
export function similarProducts(product: Product, limit: number): Product[] {
  const parentOf = (item: Product) => categoryById.get(item.categoryId)?.parentId ?? item.categoryId
  const score = (item: Product) => item.categoryId === product.categoryId ? 2 : parentOf(item) === parentOf(product) ? 1 : 0
  return products
    .filter(item => item.id !== product.id && score(item) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit)
}
