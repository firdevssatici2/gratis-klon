import type { MaybeRefOrGetter } from 'vue'

export function useFavoriteToggle(productId: MaybeRefOrGetter<string>) {
  const favorites = useFavoritesStore()
  const ui = useUiStore()

  const active = computed(() => favorites.has(toValue(productId)))
  function toggle() {
    ui.showToast(favorites.toggle(toValue(productId)) ? 'Favorilere eklendi.' : 'Favorilerden çıkarıldı.')
  }

  return { active, toggle }
}
