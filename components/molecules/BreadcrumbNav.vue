<script setup lang="ts">
defineProps<{ items: { label: string, to?: string }[] }>()
</script>

<template>
  <nav aria-label="Sayfa yolu">
    <ol class="list">
      <li><NuxtLink to="/">Ana Sayfa</NuxtLink></li>
      <li v-for="item in items" :key="item.label">
        <BaseIcon name="right" :size="12" />
        <NuxtLink v-if="item.to" :to="item.to">{{ item.label }}</NuxtLink>
        <span v-else aria-current="page">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
  padding: 16px 0;
  font-size: 13px;
  list-style: none;
}

li {
  display: flex;
  align-items: center;
  gap: 6px;
}

a:hover {
  text-decoration: underline;
}

[aria-current] {
  font-weight: 700;
}
</style>
