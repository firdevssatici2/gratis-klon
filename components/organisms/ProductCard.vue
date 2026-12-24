<script setup lang="ts">
import type { Product } from '~/types'

const { product, eager = false } = defineProps<{ product: Product, eager?: boolean }>()

const link = computed(() => `/urun/${product.slug}`)
const ui = useUiStore()
const { active: isFavorite, toggle: toggleFavorite } = useFavoriteToggle(() => product.id)
const swatches = computed(() => product.variants.slice(0, 3))
</script>

<template>
  <article class="card">
    <div class="tools">
      <button type="button" :aria-pressed="isFavorite" :aria-label="`${product.name}: favorilere ekle`" @click="toggleFavorite">
        <BaseIcon name="heart" :size="20" :filled="isFavorite" />
      </button>
      <button type="button" class="preview" :aria-label="`${product.name}: hızlı önizleme`" @click="ui.previewProduct = product">
        <BaseIcon name="eye" :size="20" />
      </button>
    </div>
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
.tools {
  position: absolute;
  z-index: 1;
  top: 8px;
  right: 8px;
  display: grid;
  gap: 4px;
}

.tools button {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgb(255 255 255 / 85%);
  color: var(--color-primary);
  cursor: pointer;
}

/* Fareyle kullanılan cihazlarda önizleme, kartın üzerine gelince görünür. */
@media (hover: hover) {
  .preview {
    opacity: 0;
  }

  .card:hover .preview,
  .preview:focus-visible {
    opacity: 1;
  }
}

.card {
  position: relative;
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
