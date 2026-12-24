import type { Banner, Brand, Campaign, Category, Product } from '../../types'
import bannersJson from './banners.json'
import brandsJson from './brands.json'
import campaignsJson from './campaigns.json'
import categoriesJson from './categories.json'
import productsJson from './products.json'

export const products: Product[] = productsJson

const imageByCategory = new Map(products.map(product => [product.categoryId, product.images[0]]))
const imageByTopCategory = new Map(products.map(product => [product.categoryId.slice(0, 4), product.images[0]]))
export const categories: Category[] = categoriesJson.map(category => ({
  ...category,
  image: (category.parentId ? imageByCategory : imageByTopCategory).get(category.id),
}))
export const brands: Brand[] = brandsJson
// JSON'daki "tone" alanı string olarak okunur; değerler veri dosyasında sabittir.
export const campaigns = (campaignsJson as Campaign[]).map(campaign => ({
  ...campaign,
  image: products.find(product => product.brandId === `b-${campaign.brand}`)?.images[0]
    ?? categories.find(category => category.slug === campaign.category)?.image,
}))
export const banners = bannersJson as Banner[]
