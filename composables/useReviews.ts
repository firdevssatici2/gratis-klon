import { collection, deleteDoc, doc, getDocs, query, setDoc, where } from 'firebase/firestore'
import type { MaybeRefOrGetter } from 'vue'
import type { Product, Review } from '~/types'

const newestFirst = (a: Review, b: Review) => b.createdAt.localeCompare(a.createdAt)

/** Bir ürünün yorumları. Herkes okuyabilir. */
export function useProductReviews(productId: MaybeRefOrGetter<string>) {
  const firebase = useFirebase()
  const { data, status, error, refresh } = useAsyncData(computed(() => `product-reviews:${toValue(productId)}`), async () => {
    const snapshot = await getDocs(query(collection(firebase().db, 'reviews'), where('productId', '==', toValue(productId))))
    return snapshot.docs.map(item => ({ ...item.data(), id: item.id }))
  }, { server: false, lazy: true })

  const reviews = computed(() => ((data.value ?? []) as unknown as Review[]).toSorted(newestFirst))
  const loading = computed(() => status.value === 'pending' || status.value === 'idle')
  const failed = computed(() => Boolean(error.value))
  return { reviews, loading, failed, refresh }
}

export function useReviewActions() {
  const auth = useAuthStore()
  const firebase = useFirebase()

  async function save(product: Pick<Product, 'id' | 'name' | 'slug'>, rating: number, comment: string): Promise<void> {
    if (!auth.user) throw new Error('Önce giriş yapmalısın.')
    const { uid, firstName, lastName } = auth.user
    const review: Omit<Review, 'id'> = {
      productId: product.id,
      productName: product.name,
      productSlug: product.slug,
      userId: uid,
      // Herkese açık olduğu için soyadın yalnızca ilk harfi yazılır.
      authorName: `${firstName} ${lastName.slice(0, 1)}`.trim() || 'Üye',
      rating,
      comment,
      createdAt: new Date().toISOString(),
    }
    await setDoc(doc(firebase().db, 'reviews', `${product.id}_${uid}`), review)
  }

  async function remove(id: string): Promise<void> {
    await deleteDoc(doc(firebase().db, 'reviews', id))
  }

  return { save, remove }
}
