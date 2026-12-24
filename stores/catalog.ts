import { defineStore } from 'pinia'
import type { Category } from '~/types'

export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<Category[]>([])
  const fetchCatalog = useCatalogFetch()

  const topCategories = computed(() => categories.value.filter(category => category.parentId === null))

  function childrenOf(id: string): Category[] {
    return categories.value.filter(category => category.parentId === id)
  }

  /** Menü ve alt bilgi aynı listeyi kullanır; API kapalıysa site menüsüz de açılır. */
  async function loadCategories(): Promise<void> {
    if (categories.value.length) return
    categories.value = await fetchCatalog<Category[]>('/categories').catch(() => [])
  }

  return { categories, topCategories, childrenOf, loadCategories }
})
