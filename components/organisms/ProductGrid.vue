<script setup lang="ts">
import type { Product } from '~/types'

const { loading = false, failed = false, skeletons = 10, columns = 5 } = defineProps<{
  products: Product[]
  loading?: boolean
  failed?: boolean
  skeletons?: number
  /** Masaüstündeki sütun sayısı */
  columns?: 4 | 5
}>()
const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <EmptyState v-if="failed" alert title="Ürünler yüklenemedi" description="Bağlantını kontrol edip tekrar dene.">
    <BaseButton @click="emit('retry')">Tekrar dene</BaseButton>
  </EmptyState>
  <div v-else-if="loading" class="grid" :style="{ '--columns': columns }" aria-busy="true">
    <BaseSkeleton v-for="index in skeletons" :key="index" height="340px" />
  </div>
  <EmptyState v-else-if="!products.length" title="Ürün bulunamadı" description="Farklı bir arama veya filtre deneyebilirsin." />
  <div v-else class="grid" :style="{ '--columns': columns }">
    <ProductCard v-for="(product, index) in products" :key="product.id" :product="product" :eager="index < 5" />
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }
}

@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
  }
}
</style>
