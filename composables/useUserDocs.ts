import { collection, getDocs, query, where } from 'firebase/firestore'

type UserCollection = 'addresses' | 'orders' | 'reviews'

/** Oturumdaki kullanıcının bir koleksiyondaki kayıtlarını getirir. Yalnızca tarayıcıda çalışır. */
export function useUserDocs<T extends { id: string }>(name: UserCollection) {
  const auth = useAuthStore()
  const firebase = useFirebase()

  const { data, status, error, refresh } = useAsyncData(computed(() => `${name}:${auth.user?.uid ?? ''}`), async () => {
    if (!auth.user) return []
    const snapshot = await getDocs(query(collection(firebase().db, name), where('userId', '==', auth.user.uid)))
    return snapshot.docs.map(item => ({ ...item.data(), id: item.id }))
  }, { server: false, lazy: true })

  // Kayıtları yalnızca bu uygulama, T tipiyle yazar; Firestore ise tipsiz döndürür.
  const items = computed(() => (data.value ?? []) as unknown as T[])
  const loading = computed(() => status.value === 'pending' || status.value === 'idle')
  const failed = computed(() => Boolean(error.value))

  return { items, loading, failed, refresh }
}
