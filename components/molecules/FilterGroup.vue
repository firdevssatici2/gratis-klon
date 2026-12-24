<script setup lang="ts">
import type { FacetOption } from '~/types'

const model = defineModel<string[]>({ required: true })
defineProps<{ title: string, options: FacetOption[] }>()

function toggle(slug: string, checked: boolean) {
  model.value = checked ? [...model.value, slug] : model.value.filter(item => item !== slug)
}
</script>

<template>
  <details class="group" open>
    <summary>{{ title }}</summary>
    <div class="options">
      <BaseCheckbox v-for="option in options" :key="option.slug" :model-value="model.includes(option.slug)" @update:model-value="toggle(option.slug, $event)">
        {{ option.name }} <small>({{ option.count }})</small>
      </BaseCheckbox>
    </div>
  </details>
</template>

<style scoped>
.group {
  padding-block: 12px;
  border-bottom: 1px solid var(--color-border);
}

summary {
  font-weight: 700;
  cursor: pointer;
}

.options {
  display: grid;
  gap: 8px;
  max-height: 260px;
  margin-top: 12px;
  overflow-y: auto;
  font-size: 14px;
}
</style>
