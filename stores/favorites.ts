import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore('favorites', () => {
  const ids = ref<string[]>([])
  const count = computed(() => ids.value.length)

  function has(productId: string): boolean {
    return ids.value.includes(productId)
  }

  /** Ürün artık favorideyse true döner. */
  function toggle(productId: string): boolean {
    const added = !has(productId)
    ids.value = added ? [...ids.value, productId] : ids.value.filter(id => id !== productId)
    return added
  }

  return { ids, count, has, toggle }
})
