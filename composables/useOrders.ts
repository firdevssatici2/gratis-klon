import { addDoc, collection, doc, updateDoc } from 'firebase/firestore'
import type { Address, Order, PaymentMethod, ShippingMethod } from '~/types'

const EXPRESS_FEE = 8990

export function useOrders() {
  const auth = useAuthStore()
  const cart = useCartStore()
  const firebase = useFirebase()
  const { items, loading, failed, refresh } = useUserDocs<Order>('orders')
  const orders = computed(() => [...items.value].sort((a, b) => b.createdAt.localeCompare(a.createdAt)))

  function shippingFeeOf(method: ShippingMethod): number {
    return method === 'express' ? EXPRESS_FEE : cart.shippingFee
  }

  async function place(address: Address, shippingMethod: ShippingMethod, paymentMethod: PaymentMethod): Promise<string> {
    if (!auth.user) throw new Error('Önce giriş yapmalısın.')
    if (!cart.lines.length) throw new Error('Sepetin boş.')
    const shippingFee = shippingFeeOf(shippingMethod)
    const { id, title, fullName, phone, city, district, line } = address
    const order: Omit<Order, 'id'> = {
      userId: auth.user.uid,
      items: cart.lines.map(item => ({
        productId: item.productId,
        variantId: item.variantId,
        quantity: item.quantity,
        slug: item.slug,
        name: item.name,
        variantName: item.variantName,
        image: item.image,
        unitPrice: item.price,
      })),
      address: { id, title, fullName, phone, city, district, line },
      shippingMethod,
      paymentMethod,
      subtotal: cart.subtotal,
      shippingFee,
      total: cart.subtotal + shippingFee,
      status: 'preparing',
      createdAt: new Date().toISOString(),
    }
    const saved = await addDoc(collection(firebase().db, 'orders'), order)
    await refresh()
    return saved.id
  }

  async function cancel(id: string): Promise<void> {
    await updateDoc(doc(firebase().db, 'orders', id), { status: 'cancelled' })
    await refresh()
  }

  return { orders, loading, failed, refresh, shippingFeeOf, place, cancel }
}
