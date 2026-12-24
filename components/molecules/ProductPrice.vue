<script setup lang="ts">
const { memberPrice = null, size = 'md' } = defineProps<{
  price: number
  memberPrice?: number | null
  size?: 'md' | 'lg'
}>()
</script>

<template>
  <div class="prices">
    <BasePrice :amount="price" :size="size" />
    <p v-if="memberPrice !== null" class="member">
      <span>Gratis Kart'a özel</span>
      <BasePrice :amount="memberPrice" :size="size" />
    </p>
  </div>
</template>

<style scoped>
.member {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0 8px;
  margin: 4px 0 0;
  padding: 4px 8px;
  border-radius: var(--radius-sm);
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 12px;
  font-weight: 600;
}
</style>
