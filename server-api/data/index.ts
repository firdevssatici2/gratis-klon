import type { Banner, Brand, Campaign, Category, Product } from '../../types'
import bannersJson from './banners.json'
import brandsJson from './brands.json'
import campaignsJson from './campaigns.json'
import categoriesJson from './categories.json'
import productsJson from './products.json'

export const products: Product[] = productsJson
export const categories: Category[] = categoriesJson
export const brands: Brand[] = brandsJson
// JSON'daki "tone" alanı string olarak okunur; değerler veri dosyasında sabittir.
export const campaigns = campaignsJson as Campaign[]
export const banners = bannersJson as Banner[]
