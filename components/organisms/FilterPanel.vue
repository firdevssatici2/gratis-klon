<script setup lang="ts">
import type { ListingFilters, ProductFacets } from '~/types'

const filters = defineModel<ListingFilters>({ required: true })
defineProps<{ facets: ProductFacets }>()

function patch(changes: Partial<ListingFilters>) {
  filters.value = { ...filters.value, ...changes }
}
</script>

<template>
  <div>
    <FilterGroup v-if="facets.categories.length > 1" title="Kategori" :options="facets.categories" :model-value="filters.categories" @update:model-value="patch({ categories: $event })" />
    <FilterGroup v-if="facets.brands.length > 1" title="Marka" :options="facets.brands" :model-value="filters.brands" @update:model-value="patch({ brands: $event })" />
    <PriceRange :min="filters.minPrice" :max="filters.maxPrice" @apply="(minPrice, maxPrice) => patch({ minPrice, maxPrice })" />
  </div>
</template>
