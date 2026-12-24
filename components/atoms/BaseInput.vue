<script setup lang="ts">
const model = defineModel<string>({ required: true })
const { type = 'text', invalid = false } = defineProps<{
  type?: 'text' | 'email' | 'password' | 'tel' | 'search'
  invalid?: boolean
}>()
</script>

<template>
  <input v-model="model" :type="type" :aria-invalid="invalid || undefined" class="input">
</template>

<style scoped>
.input {
  width: 100%;
  height: 44px;
  padding: 0 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text);
  font: inherit;
}

.input[aria-invalid='true'] {
  border-color: var(--color-danger);
}
</style>
