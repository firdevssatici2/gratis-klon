<script setup lang="ts">
const { image = '' } = defineProps<{ name: string, to: string, image?: string }>()
</script>

<template>
  <NuxtLink :to="to" class="tile">
    <span class="picture"><BaseImage :src="image" alt="" /></span>
    {{ name }}
  </NuxtLink>
</template>

<style scoped>
.tile {
  display: grid;
  justify-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
  text-align: center;
}

.picture {
  width: 88px;
  padding: 10px;
  overflow: hidden;
  border: 2px solid var(--color-primary-soft);
  border-radius: 50%;
  background: var(--color-surface);
}

.tile:hover .picture {
  border-color: var(--color-primary);
}
</style>
