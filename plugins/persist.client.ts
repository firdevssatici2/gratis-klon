import type { Ref } from 'vue'

/**
 * Sepeti ve favorileri tarayıcıda saklar. Kayıt, sayfa açıldıktan sonra okunur;
 * böylece sunucunun ürettiği HTML ile ilk görünüm aynı kalır (hidrasyon uyuşmazlığı olmaz).
 */
export default defineNuxtPlugin(() => {
  const cart = useCartStore()
  const favorites = useFavoritesStore()

  function persist<T>(key: string, state: Ref<T[]>, isItem: (value: unknown) => value is T): void {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
      if (Array.isArray(saved) && saved.every(isItem)) state.value = saved
    }
    catch {
      localStorage.removeItem(key)
    }
    watch(state, value => localStorage.setItem(key, JSON.stringify(value)), { deep: true })
  }

  const { lines } = storeToRefs(cart)
  const { ids } = storeToRefs(favorites)

  // onNuxtReady, eşzamansız sayfalar dahil bütün hidrasyonun bitmesini bekler.
  onNuxtReady(() => {
    persist('gratis-klon:cart', lines, (value): value is typeof lines.value[number] =>
      typeof value === 'object' && value !== null && 'productId' in value && 'quantity' in value && 'price' in value && 'stock' in value)
    persist('gratis-klon:favorites', ids, (value): value is string => typeof value === 'string')
  })
})
