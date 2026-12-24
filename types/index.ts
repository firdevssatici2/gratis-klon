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
}

export interface Brand {
  id: Id
  slug: string
  name: string
}

export interface ProductVariant {
  id: Id
  name: string
  colorHex?: string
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
  /** İndirimsiz fiyat, kuruş cinsinden */
  listPrice: number
  images: string[]
  variants: ProductVariant[]
  rating: number
  reviewCount: number
}

export type ProductSort = 'recommended' | 'price-asc' | 'price-desc' | 'rating'

export interface ProductQuery {
  q?: string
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
  image: string
  productIds: Id[]
}

export interface Banner {
  id: Id
  title: string
  image: string
  href: string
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

export interface Address {
  id: Id
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  line: string
}

export interface Review {
  id: Id
  productId: Id
  userId: Id
  rating: number
  comment: string
  createdAt: string
}

export type OrderStatus = 'preparing' | 'shipped' | 'delivered' | 'cancelled'

export interface OrderItem extends CartItem {
  name: string
  unitPrice: number
}

export interface Order {
  id: Id
  userId: Id
  items: OrderItem[]
  address: Address
  shippingFee: number
  total: number
  status: OrderStatus
  createdAt: string
}
