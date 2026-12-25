<script setup lang="ts">
defineProps<{ to: string }>()
</script>

<template>
  <NuxtLink :to="to" class="link-button"><slot /></NuxtLink>
</template>

<style scoped>
.link-button {
  display: block;
  padding: 12px 20px;
  border-radius: var(--radius-sm);
  background: var(--color-primary-dark);
  color: var(--color-surface);
  font-weight: 700;
  text-align: center;
}
</style>
