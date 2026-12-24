<script setup lang="ts">
import type { Product } from '~/types'

const { product, eager = false } = defineProps<{ product: Product, eager?: boolean }>()

const link = computed(() => `/urun/${product.slug}`)
const swatches = computed(() => product.variants.slice(0, 3))
</script>

<template>
  <article class="card">
    <NuxtLink :to="link" class="body">
      <BaseImage :src="product.images[0] ?? ''" :alt="product.name" :eager="eager" />
      <div class="swatches">
        <template v-if="swatches.length">
          <span v-for="variant in swatches" :key="variant.id" class="swatch"><BaseImage :src="variant.image" alt="" /></span>
          <small>{{ product.variants.length }} renk</small>
        </template>
      </div>
      <h3>{{ product.name }}</h3>
      <RatingSummary :rating="product.rating" :review-count="product.reviewCount" />
    </NuxtLink>
    <ProductPrice :price="product.price" :member-price="product.memberPrice" class="price" />
  </article>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  transition: box-shadow 0.2s;
}

.card:hover {
  box-shadow: var(--shadow);
}

.body {
  flex: 1;
}

.swatches {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 32px;
  white-space: nowrap;
}

.swatch {
  width: 24px;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 50%;
}

h3 {
  display: -webkit-box;
  height: 3em;
  margin: 4px 0;
  overflow: hidden;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.5;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.price {
  min-height: 62px;
  margin-top: 8px;
}
</style>
