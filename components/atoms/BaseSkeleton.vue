<script setup lang="ts">
const { height = '16px', width = '100%' } = defineProps<{ height?: string, width?: string }>()
</script>

<template>
  <span class="skeleton" :style="{ height, width }" aria-hidden="true" />
</template>

<style scoped>
.skeleton {
  display: block;
  border-radius: var(--radius-sm);
  background: var(--color-primary-soft);
  animation: pulse 1.4s ease-in-out infinite;
}

@keyframes pulse {
  50% { opacity: 0.5; }
}
</style>
