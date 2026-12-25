import { defineStore } from 'pinia'
import type { CartLine, Product, ProductVariant } from '~/types'

export const MAX_PER_LINE = 10
export const FREE_SHIPPING_LIMIT = 50000
const SHIPPING_FEE = 5990

export const lineKey = (line: Pick<CartLine, 'productId' | 'variantId'>) => `${line.productId}:${line.variantId ?? ''}`

export const useCartStore = defineStore('cart', () => {
  const lines = ref<CartLine[]>([])

  const count = computed(() => lines.value.reduce((sum, line) => sum + line.quantity, 0))
  const subtotal = computed(() => lines.value.reduce((sum, line) => sum + line.price * line.quantity, 0))
  const shippingFee = computed(() => subtotal.value === 0 || subtotal.value >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_FEE)
  const total = computed(() => subtotal.value + shippingFee.value)

  function limitOf(line: Pick<CartLine, 'stock'>): number {
    return Math.min(line.stock, MAX_PER_LINE)
  }

  /** Eklenen adedi döndürür; stok veya satır sınırı dolduysa 0 olur. */
  function add(product: Product, variant: ProductVariant | null, quantity: number): number {
    const candidate: CartLine = {
      productId: product.id,
      variantId: variant?.id ?? null,
      quantity: 0,
      slug: product.slug,
      name: product.name,
      variantName: variant?.name ?? '',
      image: variant?.image ?? product.images[0] ?? '',
      price: product.price,
      memberPrice: product.memberPrice,
      stock: variant?.stock ?? product.stock,
    }
    const existing = lines.value.find(line => lineKey(line) === lineKey(candidate))
    const before = existing?.quantity ?? 0
    const after = Math.min(before + quantity, limitOf(candidate))
    if (after <= before) return 0
    if (existing) existing.quantity = after
    else lines.value.push({ ...candidate, quantity: after })
    return after - before
  }

  /** Misafirken eklenenleri hesaptaki sepetle birleştirir; aynı üründe büyük adet geçerlidir. */
  function mergeWith(saved: CartLine[]): void {
    const merged = new Map(saved.map(line => [lineKey(line), line]))
    for (const line of lines.value) {
      const existing = merged.get(lineKey(line))
      merged.set(lineKey(line), { ...line, quantity: Math.max(line.quantity, existing?.quantity ?? 0) })
    }
    lines.value = [...merged.values()]
  }

  function setQuantity(target: CartLine, quantity: number): void {
    const line = lines.value.find(item => lineKey(item) === lineKey(target))
    if (line) line.quantity = Math.max(1, Math.min(quantity, limitOf(line)))
  }

  function remove(target: CartLine): void {
    lines.value = lines.value.filter(line => lineKey(line) !== lineKey(target))
  }

  function clear(): void {
    lines.value = []
  }

  return { lines, count, subtotal, shippingFee, total, limitOf, add, mergeWith, setQuantity, remove, clear }
})
