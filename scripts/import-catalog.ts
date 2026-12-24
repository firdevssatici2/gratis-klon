/**
 * Tarayıcıda "Web sayfası, tamamı" olarak kaydedilen kategori sayfalarından
 * örnek katalog verisini üretir. İnternete istek atmaz.
 *
 * Girdi:  gorseller/<klasör>/*.html ve yanındaki *_files klasörü
 * Çıktı:  server-api/data/categories.json, brands.json, products.json ve public/images/products/*.webp
 */
import { existsSync } from 'node:fs'
import { mkdir, readdir, readFile, unlink, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'
import { MULTI_WORD_BRANDS } from './brand-names'
import type { Brand, Category, Product, ProductVariant } from '../types'

interface Card {
  id: string
  slug: string
  subSlug: string
  topSlug: string
  name: string
  price: number
  memberPrice: number | null
  reviewCount: number
  image: string
}

const INPUT = 'gorseller'
const DATA = 'server-api/data'
const IMAGES = 'public/images/products'
/** Depo gereksiz büyümesin diye kategori başına üst sınır. */
const PER_CATEGORY = 150
const MAX_VARIANTS = 6
const PARALLEL = 4

function decode(value: string): string {
  return value
    .replace(/&nbsp;|\u00a0/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#(?:39|x27);/g, '\'')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim()
}

function plainText(html: string): string {
  return decode(html.replace(/<[^>]+>/g, ' '))
}

/** "1.274 ,00 TL" -> 127400 kuruş */
function prices(text: string): number[] {
  return [...text.matchAll(/([\d.]+)\s*,(\d{2}) TL/g)]
    .map(match => Number(match[1]!.replaceAll('.', '')) * 100 + Number(match[2]))
}

/** Aynı ürün her çalıştırmada aynı örnek değeri alır. */
function seeded(id: string, max: number): number {
  let hash = 7
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) % 100003
  return hash % max
}

function readCategories(html: string, found: Map<string, Category>): void {
  for (const match of html.matchAll(/<a [^>]*href="(?:https:\/\/www\.gratis\.com)?\/(?:([\w-]+)\/)?([\w-]+)-c-(\d{3}|\d{7})"[^>]*>(.*?)<\/a>/gs)) {
    const [, parent, slug = '', code = '', label = ''] = match
    const name = plainText(label)
    // Alt kategoriler menüde /ust/alt-c-kod biçimindedir; kampanya bağlantıları elenir.
    if (!name || found.has(code) || (code.length === 7) !== Boolean(parent)) continue
    found.set(code, { id: `c${code}`, slug, name, parentId: parent ? `c${code.slice(0, 3)}` : null })
  }
}

function readCards(html: string, topSlug: string): Card[] {
  const parts = html.split(/<a [^>]*href="https:\/\/www\.gratis\.com\/(?=[\w-]+\/[^"]*-p-\d{8}")/).slice(1)
  return parts.flatMap((part): Card[] => {
    const link = part.match(/^([\w-]+)\/([\w-]+)-p-(\d{8})"/)
    const title = part.match(/<h3[^>]*>(.*?)<\/h3>(.*)/s)
    const image = part.match(/\/(\d{8}-[\w-]+_1024x1024\.jpg)"/)
    if (!link || !title || !image) return []
    const text = plainText(title[2]!)
    const [price, memberPrice = null] = prices(text)
    if (!price) return []
    return [{
      id: link[3]!,
      slug: `${link[2]}-p-${link[3]}`,
      subSlug: link[1]!,
      topSlug,
      name: plainText(title[1]!),
      price,
      memberPrice: memberPrice !== null && memberPrice < price ? memberPrice : null,
      reviewCount: Number(text.match(/\((\d+)\)/)?.[1] ?? 0),
      image: image[1]!,
    }]
  })
}

/** "LYKD Dudak Kalemi 105 Caramel" -> ["LYKD Dudak Kalemi", "105 Caramel"] */
function splitShade(name: string): [string, string] | null {
  const match = name.match(/^(.{8,}?) ((?:No: ?)?\d{2,3}(?: \p{Lu}[\p{L}&' -]*)?)$/u)
  return match ? [match[1]!, match[2]!] : null
}

const files = new Map<string, string>()
const categories = new Map<string, Category>()
const cards = new Map<string, Card>()

for (const folder of await readdir(INPUT)) {
  for (const entry of await readdir(join(INPUT, folder), { withFileTypes: true })) {
    const path = join(INPUT, folder, entry.name)
    if (entry.isDirectory()) {
      for (const file of await readdir(path)) files.set(file, join(path, file))
    }
    else if (/\.html?$/i.test(entry.name)) {
      const html = await readFile(path, 'utf8')
      // Klasör adı yerine sayfanın gerçek adresine bakılır; kayıt yanlış klasörde olabilir.
      const topSlug = html.match(/saved from url=\(\d+\)https:\/\/www\.gratis\.com\/([\w-]+)-c-\d{3}\b/)?.[1]
      if (!topSlug) {
        console.warn(`Atlandı, kategori sayfası değil: ${path}`)
        continue
      }
      if (topSlug !== folder) console.warn(`"${folder}" klasöründeki kayıt aslında "${topSlug}" sayfası.`)
      readCategories(html, categories)
      for (const card of readCards(html, topSlug)) if (!cards.has(card.id)) cards.set(card.id, card)
    }
  }
}

const lower = (text: string) => text.toLocaleLowerCase('tr')
// "Pastel" ile "Show by Pastel" gibi adlar karışmasın diye uzun adlar önce denenir.
const multiWordBrands = [...MULTI_WORD_BRANDS].sort((a, b) => b.length - a.length)
const brands = new Map<string, Brand>()

function brandOf(productName: string): Brand {
  const name = multiWordBrands.find(item => lower(productName).startsWith(`${lower(item)} `)) ?? productName.split(' ')[0]!
  const slug = lower(name).replaceAll('ı', 'i').normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  const brand = brands.get(slug) ?? { id: `b-${slug}`, slug, name }
  brands.set(slug, brand)
  return brand
}

// Renk seçenekleri olan kartları tek üründe toplar.
const groups = new Map<string, Card[]>()
for (const card of cards.values()) {
  if (!files.has(card.image)) continue
  const key = `${card.topSlug}|${splitShade(card.name)?.[0] ?? card.name}`
  groups.set(key, [...(groups.get(key) ?? []), card])
}

const allCategories = [...categories.values()]
const products: Product[] = []
const images = new Set<string>()
const perCategory = new Map<string, number>()

for (const [key, group] of groups) {
  const first = group[0]!
  const top = allCategories.find(item => item.slug === first.topSlug && !item.parentId)
  if (!top || (perCategory.get(top.id) ?? 0) >= PER_CATEGORY) continue
  perCategory.set(top.id, (perCategory.get(top.id) ?? 0) + 1)

  const imageUrl = (card: Card) => {
    images.add(card.image)
    return `/images/products/${card.image.replace(/_1024x1024\.jpg$/, '.webp')}`
  }
  const name = group.length > 1 ? key.split('|')[1]! : first.name
  const category = allCategories.find(item => item.slug === first.subSlug && item.parentId === top.id) ?? top
  const variants: ProductVariant[] = group.length > 1
    ? group.slice(0, MAX_VARIANTS).map(card => ({ id: card.id, name: splitShade(card.name)![1], image: imageUrl(card), stock: seeded(card.id, 25) }))
    : []

  products.push({
    id: first.id,
    slug: first.slug,
    name,
    description: `${name}, ${category.name} kategorisinde yer alan örnek bir üründür. Bu açıklama öğrenci projesi için yazılmıştır; gerçek ürün bilgisi içermez.`,
    categoryId: category.id,
    brandId: brandOf(first.name).id,
    price: first.price,
    memberPrice: first.memberPrice,
    images: variants.length ? variants.map(item => item.image) : [imageUrl(first)],
    variants,
    stock: variants.length ? variants.reduce((sum, item) => sum + item.stock, 0) : 3 + seeded(first.id, 40),
    rating: 3.5 + seeded(first.id, 16) / 10,
    reviewCount: first.reviewCount,
  })
}

await mkdir(IMAGES, { recursive: true })
const wanted = new Set([...images].map(image => image.replace(/_1024x1024\.jpg$/, '.webp')))
for (const file of await readdir(IMAGES)) {
  if (file.endsWith('.webp') && !wanted.has(file)) await unlink(join(IMAGES, file))
}

const queue = [...images].filter(image => !existsSync(join(IMAGES, image.replace(/_1024x1024\.jpg$/, '.webp'))))
console.log(`${queue.length} yeni görsel çevriliyor…`)
await Promise.all(Array.from({ length: PARALLEL }, async () => {
  for (let image = queue.pop(); image; image = queue.pop()) {
    await sharp(await readFile(files.get(image)!))
      .resize({ width: 640, height: 640, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(join(IMAGES, image.replace(/_1024x1024\.jpg$/, '.webp')))
  }
}))

const used = new Set(products.map(product => product.categoryId))
const keptCategories = allCategories.filter(item => !item.parentId || used.has(item.id)).sort((a, b) => a.id.localeCompare(b.id))
const save = (file: string, data: unknown) => writeFile(join(DATA, file), `${JSON.stringify(data, null, 2)}\n`)
await save('categories.json', keptCategories)
await save('brands.json', [...brands.values()].sort((a, b) => a.name.localeCompare(b.name, 'tr')))
await save('products.json', products)

for (const top of keptCategories.filter(item => !item.parentId)) {
  console.log(`${top.slug}: ${perCategory.get(top.id) ?? 0} ürün`)
}
console.log(`Toplam: ${products.length} ürün, ${wanted.size} görsel, ${brands.size} marka`)
