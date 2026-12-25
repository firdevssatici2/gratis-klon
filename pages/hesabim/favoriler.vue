<script setup lang="ts">
import type { Paginated, Product } from '~/types'

useHead({ title: 'Favorilerim' })

const PAGE_SIZE = 60
const favorites = useFavoritesStore()
const fetchCatalog = useCatalogFetch()

// Sayfa açılırken bir kez istenir; favoriden çıkarılan ürün yeni istek atmadan listeden düşer.
const { data, status, error, refresh } = useAsyncData('favorite-products', async () => {
  if (!favorites.ids.length) return []
  const page = await fetchCatalog<Paginated<Product>>('/products', { ids: favorites.ids.slice(-PAGE_SIZE).join(','), pageSize: PAGE_SIZE })
  return page.items
}, { lazy: true, getCachedData: () => undefined })
const products = computed(() => (data.value ?? []).filter(product => favorites.has(product.id)))
</script>

<template>
  <div>
    <h1>Favorilerim</h1>
    <EmptyState v-if="!favorites.count" icon="heart" title="Favorin yok" description="Ürünlerdeki kalp simgesiyle favori ekleyebilirsin." />
    <ProductGrid v-else :products="products" :loading="status === 'pending'" :failed="Boolean(error)" :columns="4" @retry="refresh()" />
  </div>
</template>
