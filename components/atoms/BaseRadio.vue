<script setup lang="ts">
const model = defineModel<string>({ required: true })
defineProps<{ value: string, name: string }>()
</script>

<template>
  <label class="radio">
    <input v-model="model" type="radio" :name="name" :value="value">
    <span><slot /></span>
  </label>
</template>

<style scoped>
.radio {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  cursor: pointer;
}

input {
  flex: none;
  width: 18px;
  height: 18px;
  margin: 3px 0 0;
  accent-color: var(--color-primary);
}
</style>
