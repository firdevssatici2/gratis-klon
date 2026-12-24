<script setup lang="ts">
const model = defineModel<boolean>({ required: true })
</script>

<template>
  <label class="checkbox">
    <input v-model="model" type="checkbox">
    <span><slot /></span>
  </label>
</template>

<style scoped>
.checkbox {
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
