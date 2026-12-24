<script setup lang="ts">
import type { ProductSort } from '~/types'

const model = defineModel<ProductSort>({ required: true })

const options: { value: ProductSort, label: string }[] = [
  { value: 'recommended', label: 'Önerilen' },
  { value: 'price-asc', label: 'Fiyat: düşükten yükseğe' },
  { value: 'price-desc', label: 'Fiyat: yüksekten düşüğe' },
  { value: 'rating', label: 'En yüksek puan' },
]

const selected = computed({
  get: (): string => model.value,
  set: (value: string) => {
    model.value = options.find(option => option.value === value)?.value ?? 'recommended'
  },
})
</script>

<template>
  <BaseSelect v-model="selected" :options="options" aria-label="Sıralama" />
</template>
