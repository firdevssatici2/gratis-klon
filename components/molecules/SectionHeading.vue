<script setup lang="ts">
const { to = '', linkLabel = 'Tümünü gör' } = defineProps<{ title: string, to?: string, linkLabel?: string }>()
</script>

<template>
  <div class="heading">
    <h2>{{ title }}</h2>
    <NuxtLink v-if="to" :to="to">{{ linkLabel }} <BaseIcon name="right" :size="14" /></NuxtLink>
  </div>
</template>

<style scoped>
.heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}

h2 {
  margin: 0;
  font-size: 24px;
}

a {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: none;
  color: var(--color-primary);
  font-weight: 700;
}
</style>
