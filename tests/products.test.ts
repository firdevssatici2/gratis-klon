import { describe, expect, it } from 'vitest'
import { filterProducts, listProducts, normalize } from '../server-api/products'

describe('katalog API', () => {
  it('aramada Türkçe karakter farkını yok sayar', () => {
    expect(normalize('ŞAMPUAN Işıltı')).toBe('sampuan isilti')
    expect(filterProducts({ q: 'sampuan' })).toEqual(filterProducts({ q: 'ŞAMPUAN' }))
  })

  it('kategori ve fiyat aralığına göre süzer', () => {
    const items = filterProducts({ category: 'makyaj', minPrice: 10000, maxPrice: 30000 })
    expect(items.length).toBeGreaterThan(0)
    expect(items.every(item => item.price >= 10000 && item.price <= 30000)).toBe(true)
  })

  it('sıralar ve sayfalara böler', () => {
    const { items, meta } = listProducts({ sort: 'price-asc', page: 2, pageSize: 10 })
    const prices = items.map(item => item.price)
    expect(prices).toEqual([...prices].sort((a, b) => a - b))
    expect(meta).toMatchObject({ page: 2, pageSize: 10, totalPages: Math.ceil(meta.totalItems / 10) })
  })
})
