import { onAuthStateChanged } from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { CartLine } from '~/types'

const CART_KEY = 'gratis-klon:cart'
const FAVORITES_KEY = 'gratis-klon:favorites'
/** Tarayıcıdaki sepetin hangi hesaba ait olduğu; misafirde boştur. */
const OWNER_KEY = 'gratis-klon:owner'

const isString = (value: unknown): value is string => typeof value === 'string'
const isLine = (value: unknown): value is CartLine =>
  typeof value === 'object' && value !== null && 'productId' in value && 'quantity' in value && 'price' in value && 'stock' in value

function listOf<T>(value: unknown, isItem: (item: unknown) => item is T): T[] {
  return Array.isArray(value) ? value.filter(isItem) : []
}

function readLocal<T>(key: string, isItem: (item: unknown) => item is T): T[] {
  try {
    return listOf(JSON.parse(localStorage.getItem(key) ?? '[]'), isItem)
  }
  catch {
    return []
  }
}

/**
 * Oturumu izler; sepeti ve favorileri misafirde tarayıcıda, üyede ayrıca Firestore'da saklar.
 * `$accountReady`, oturum ve sepet ilk kez belli olunca tamamlanır; middleware'ler bunu bekler.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const cart = useCartStore()
  const auth = useAuthStore()
  const ui = useUiStore()
  const { lines } = storeToRefs(cart)
  const { ids } = storeToRefs(useFavoritesStore())
  const { loadUser } = useAuth()
  const { $firebase: firebase } = useNuxtApp()

  let syncedUid: string | null = null

  async function push(uid: string): Promise<void> {
    if (!firebase) return
    await Promise.all([
      setDoc(doc(firebase.db, 'carts', uid), { lines: lines.value.map(line => ({ ...line })) }),
      setDoc(doc(firebase.db, 'favorites', uid), { productIds: [...ids.value] }),
    ])
  }

  async function pull(uid: string): Promise<void> {
    if (!firebase) return
    const [savedCart, savedFavorites] = await Promise.all([
      getDoc(doc(firebase.db, 'carts', uid)),
      getDoc(doc(firebase.db, 'favorites', uid)),
    ])
    const savedLines = listOf(savedCart.data()?.lines, isLine)
    const savedIds = listOf(savedFavorites.data()?.productIds, isString)

    if (localStorage.getItem(OWNER_KEY) === uid && savedCart.exists()) {
      // Bu tarayıcı zaten bu hesaptaydı: başka cihazda silinen ürün geri gelmesin diye buluttaki geçerlidir.
      lines.value = savedLines
      ids.value = savedIds
    }
    else {
      cart.mergeWith(savedLines)
      ids.value = [...new Set([...savedIds, ...ids.value])]
      await push(uid)
    }
    localStorage.setItem(OWNER_KEY, uid)
    syncedUid = uid
  }

  function reportSyncError(): void {
    ui.showToast('Sepetin hesabınla eşitlenemedi. Bağlantını kontrol et.', 'error')
  }

  function forgetUser(): void {
    syncedUid = null
    auth.user = null
    if (!localStorage.getItem(OWNER_KEY)) return
    localStorage.removeItem(OWNER_KEY)
    lines.value = []
    ids.value = []
  }

  function start(done: () => void): void {
    lines.value = readLocal(CART_KEY, isLine)
    ids.value = readLocal(FAVORITES_KEY, isString)

    watch([lines, ids], () => {
      localStorage.setItem(CART_KEY, JSON.stringify(lines.value))
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids.value))
      if (syncedUid) push(syncedUid).catch(reportSyncError)
    }, { deep: true })

    if (!firebase) return done()
    onAuthStateChanged(firebase.auth, async (account) => {
      if (account) {
        await loadUser(account)
        await pull(account.uid).catch(reportSyncError)
      }
      else {
        forgetUser()
      }
      done()
    })
  }

  const accountReady = new Promise<void>((resolve) => {
    // Sunucuda üretilen sayfada ilk görünüm aynı kalsın diye hidrasyonun bitmesi beklenir.
    if (nuxtApp.payload.serverRendered) onNuxtReady(() => start(resolve))
    else start(resolve)
  })

  return { provide: { accountReady } }
})
