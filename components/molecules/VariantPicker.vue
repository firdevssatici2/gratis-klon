<script setup lang="ts">
import type { ProductVariant } from '~/types'

const model = defineModel<string>({ required: true })
defineProps<{ variants: ProductVariant[] }>()
</script>

<template>
  <div class="variants" role="group" aria-label="Renk seçimi">
    <button
      v-for="variant in variants" :key="variant.id" type="button" class="variant"
      :aria-pressed="variant.id === model" :disabled="variant.stock === 0" @click="model = variant.id"
    >
      <span class="picture"><BaseImage :src="variant.image" alt="" /></span>
      {{ variant.name }}
      <small v-if="variant.stock === 0">Tükendi</small>
    </button>
  </div>
</template>

<style scoped>
.variants {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.variant {
  display: grid;
  justify-items: center;
  align-content: start;
  gap: 4px;
  width: 92px;
  padding: 6px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: inherit;
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}

.variant[aria-pressed='true'] {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 1px var(--color-primary);
  font-weight: 700;
}

.variant:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.picture {
  width: 48px;
}
</style>
