import type { Product, ProductVariant } from '~/types'

/** Sepete ekler, sonucu bildirir ve mini sepeti açar. */
export function useAddToCart() {
  const cart = useCartStore()
  const ui = useUiStore()

  return (product: Product, variant: ProductVariant | null, quantity = 1): void => {
    const added = cart.add(product, variant, quantity)
    if (added === 0) {
      ui.showToast('Bu üründen daha fazla ekleyemezsin.', 'error')
      return
    }
    ui.closeOverlays()
    ui.miniCartOpen = true
    ui.showToast(added < quantity ? `Stok sınırı nedeniyle ${added} adet eklendi.` : 'Ürün sepete eklendi.')
  }
}
