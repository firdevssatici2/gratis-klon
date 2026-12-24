<script setup lang="ts">
const { tone = 'primary' } = defineProps<{ tone?: 'primary' | 'accent' | 'soft' }>()
</script>

<template>
  <span class="badge" :class="tone"><slot /></span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  padding: 2px 6px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 700;
  line-height: 16px;
}

.primary {
  background: var(--color-primary);
  color: var(--color-surface);
}

.accent {
  background: var(--color-accent);
  color: var(--color-primary-dark);
}

.soft {
  background: var(--color-primary-soft);
  color: var(--color-primary);
}
</style>
