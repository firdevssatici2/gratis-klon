import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { useCartStore } from '../stores/cart'
import type { Product } from '../types'

const product: Product = {
  id: 'p1', slug: 'ornek-ruj', name: 'Örnek Ruj', description: '', categoryId: 'c1', brandId: 'b1',
  price: 20000, memberPrice: null, images: ['/a.webp'], variants: [], stock: 4, rating: 4, reviewCount: 1,
}

describe('sepet', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('aynı ürünü tek satırda toplar', () => {
    const cart = useCartStore()
    cart.add(product, null, 1)
    cart.add(product, null, 2)
    expect(cart.lines).toHaveLength(1)
    expect(cart.count).toBe(3)
  })

  it('stoktan fazlasını eklemez', () => {
    const cart = useCartStore()
    expect(cart.add(product, null, 9)).toBe(4)
    expect(cart.add(product, null, 1)).toBe(0)
  })

  it('500 TL altında kargo ücreti ekler, üstünde eklemez', () => {
    const cart = useCartStore()
    cart.add(product, null, 2)
    expect(cart.total).toBe(40000 + 5990)
    cart.add(product, null, 1)
    expect(cart.total).toBe(60000)
  })

  it('misafir sepetini hesaptakiyle birleştirirken büyük adedi alır', () => {
    const cart = useCartStore()
    cart.add(product, null, 1)
    const [line] = cart.lines
    if (!line) throw new Error('Satır eklenmedi')
    cart.mergeWith([{ ...line, quantity: 3 }, { ...line, productId: 'p2' }])
    expect(cart.lines.map(item => [item.productId, item.quantity])).toEqual([['p1', 3], ['p2', 1]])
  })
})
