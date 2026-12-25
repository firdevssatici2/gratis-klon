export type Id = string

export interface ApiError {
  code: 'BAD_REQUEST' | 'NOT_FOUND' | 'INTERNAL_ERROR'
  message: string
}

export type ApiResponse<T> =
  | { success: true, data: T }
  | { success: false, error: ApiError }

export interface PageMeta {
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
}

export interface Paginated<T> {
  items: T[]
  meta: PageMeta
}

export interface Category {
  id: Id
  slug: string
  name: string
  parentId: Id | null
  /** Kategoriden örnek bir ürün görseli */
  image?: string
}

export interface Brand {
  id: Id
  slug: string
  name: string
}

export interface ProductVariant {
  id: Id
  name: string
  image: string
  stock: number
}

export interface Product {
  id: Id
  slug: string
  name: string
  description: string
  categoryId: Id
  brandId: Id
  /** Kuruş cinsinden: 19990 = 199,90 TL */
  price: number
  /** Gratis Kart (Gold & Platinum) fiyatı, kuruş cinsinden; yoksa null */
  memberPrice: number | null
  images: string[]
  variants: ProductVariant[]
  stock: number
  rating: number
  reviewCount: number
}

/** Ürün detayında kategori ve marka adları da gelir. */
export interface ProductDetail extends Product {
  category: Category
  parentCategory: Category | null
  brand: Brand
}

export interface FacetOption {
  slug: string
  name: string
  count: number
}

export interface ProductFacets {
  categories: FacetOption[]
  brands: FacetOption[]
  minPrice: number
  maxPrice: number
}

export interface SearchSuggestions {
  products: Pick<Product, 'id' | 'slug' | 'name' | 'images'>[]
  categories: Category[]
  brands: Brand[]
}

/** Liste sayfalarında adres çubuğunda tutulan seçimler. Fiyatlar TL cinsindendir. */
export interface ListingFilters {
  categories: string[]
  brands: string[]
  minPrice: string
  maxPrice: string
}

export type ProductSort = 'recommended' | 'price-asc' | 'price-desc' | 'rating'

export interface ProductQuery {
  q?: string
  /** Virgülle ayrılmış ürün kimlikleri (favoriler için) */
  ids?: string
  category?: string
  brand?: string
  minPrice?: number
  maxPrice?: number
  sort?: ProductSort
  page?: number
  pageSize?: number
}

export interface Campaign {
  id: Id
  slug: string
  title: string
  description: string
  /** Kampanyaya giren ürünleri belirleyen süzgeç */
  category?: string
  brand?: string
  image?: string
  tone: BannerTone
}

export type BannerTone = 'purple' | 'pink' | 'yellow'

export interface Banner {
  id: Id
  title: string
  subtitle: string
  image: string
  href: string
  tone: BannerTone
}

export interface User {
  uid: Id
  email: string
  firstName: string
  lastName: string
}

export interface CartItem {
  productId: Id
  variantId: Id | null
  quantity: number
}

/** Sepet satırı, ürünün eklendiği andaki bilgisini de taşır. */
export interface CartLine extends CartItem {
  slug: string
  name: string
  variantName: string
  image: string
  price: number
  memberPrice: number | null
  stock: number
}

export interface Address {
  id: Id
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  line: string
}

/** Firestore'da `userId` alanı, kaydın kime ait olduğunu güvenlik kurallarına bildirir. */
export interface OwnedAddress extends Address {
  userId: Id
}

/** Belge kimliği `<productId>_<userId>`: bir kullanıcı bir ürüne tek yorum yazabilir. */
export interface Review {
  id: Id
  productId: Id
  productName: string
  productSlug: string
  userId: Id
  authorName: string
  rating: number
  comment: string
  createdAt: string
}

export type OrderStatus = 'preparing' | 'shipped' | 'delivered' | 'cancelled'

export interface OrderItem extends CartItem {
  slug: string
  name: string
  variantName: string
  image: string
  unitPrice: number
}

export type ShippingMethod = 'standard' | 'express'
export type PaymentMethod = 'card' | 'cash'

/** Kart bilgisi hiçbir zaman saklanmaz; yalnızca ödeme türü yazılır. */
export interface Order {
  id: Id
  userId: Id
  items: OrderItem[]
  address: Address
  shippingMethod: ShippingMethod
  paymentMethod: PaymentMethod
  subtotal: number
  shippingFee: number
  total: number
  status: OrderStatus
  createdAt: string
}
