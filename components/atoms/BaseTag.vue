<script setup lang="ts">
defineProps<{ removeLabel: string }>()
const emit = defineEmits<{ remove: [] }>()
</script>

<template>
  <span class="tag">
    <slot />
    <button type="button" :aria-label="removeLabel" @click="emit('remove')">×</button>
  </span>
</template>

<style scoped>
.tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 6px 4px 12px;
  border-radius: 16px;
  background: var(--color-primary-soft);
  font-size: 14px;
}

button {
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
}
</style>
