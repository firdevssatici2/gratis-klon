<script setup lang="ts">
const { size = 'md', strike = false } = defineProps<{
  /** Kuruş cinsinden */
  amount: number
  size?: 'sm' | 'md' | 'lg'
  strike?: boolean
}>()
</script>

<template>
  <component :is="strike ? 's' : 'span'" class="price" :class="size">{{ formatPrice(amount) }}</component>
</template>

<style scoped>
.price {
  font-weight: 700;
  white-space: nowrap;
}

.sm { font-size: 14px; }
.md { font-size: 18px; }
.lg { font-size: 28px; }

s.price {
  font-weight: 400;
  opacity: 0.6;
}
</style>
