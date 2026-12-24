<script setup lang="ts">
const model = defineModel<string>({ required: true })
defineProps<{ options: { value: string, label: string }[] }>()
</script>

<template>
  <select v-model="model" class="select">
    <option v-for="option in options" :key="option.value" :value="option.value">
      {{ option.label }}
    </option>
  </select>
</template>

<style scoped>
.select {
  height: 44px;
  padding: 0 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text);
  font: inherit;
  cursor: pointer;
}
</style>
