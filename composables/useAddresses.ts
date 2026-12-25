import { addDoc, collection, deleteDoc, doc, setDoc } from 'firebase/firestore'
import type { Address, OwnedAddress } from '~/types'

export function useAddresses() {
  const auth = useAuthStore()
  const firebase = useFirebase()
  const { items: addresses, loading, failed, refresh } = useUserDocs<OwnedAddress>('addresses')

  /** `id` boşsa yeni adres ekler. Kaydedilen adresin kimliğini döndürür. */
  async function save({ id, ...fields }: Address): Promise<string> {
    if (!auth.user) throw new Error('Önce giriş yapmalısın.')
    const data = { ...fields, userId: auth.user.uid }
    const { db } = firebase()
    if (id) await setDoc(doc(db, 'addresses', id), data)
    const savedId = id || (await addDoc(collection(db, 'addresses'), data)).id
    await refresh()
    return savedId
  }

  async function remove(id: string): Promise<void> {
    await deleteDoc(doc(firebase().db, 'addresses', id))
    await refresh()
  }

  return { addresses, loading, failed, refresh, save, remove }
}
