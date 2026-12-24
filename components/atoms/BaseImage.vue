<script setup lang="ts">
const { src, eager = false } = defineProps<{ src: string, alt: string, eager?: boolean }>()

const failed = ref(false)
watch(() => src, () => {
  failed.value = false
})
</script>

<template>
  <span v-if="failed" class="fallback" role="img" :aria-label="alt">Görsel yok</span>
  <img v-else :src="src" :alt="alt" :loading="eager ? 'eager' : 'lazy'" class="image" @error="failed = true">
</template>

<style scoped>
.image,
.fallback {
  width: 100%;
  aspect-ratio: 1;
}

.image {
  object-fit: contain;
}

.fallback {
  display: grid;
  place-items: center;
  background: var(--color-surface-muted);
  font-size: 13px;
}
</style>
