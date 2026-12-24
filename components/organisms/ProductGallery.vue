<script setup lang="ts">
const selected = defineModel<string>('selected', { required: true })
defineProps<{ images: string[], name: string }>()
</script>

<template>
  <div class="gallery">
    <div v-if="images.length > 1" class="thumbs">
      <button v-for="(image, index) in images" :key="image" type="button" :aria-label="`${index + 1}. görseli göster`" :aria-pressed="image === selected" @click="selected = image">
        <BaseImage :src="image" alt="" />
      </button>
    </div>
    <div class="main"><BaseImage :src="selected" :alt="name" eager /></div>
  </div>
</template>

<style scoped>
.gallery {
  display: flex;
  flex-direction: column-reverse;
  gap: 12px;
}

.main {
  flex: 1;
  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.thumbs {
  display: flex;
  gap: 8px;
  overflow-x: auto;
}

button {
  flex: none;
  width: 64px;
  padding: 4px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  cursor: pointer;
}

button[aria-pressed='true'] {
  border-color: var(--color-primary);
}

@media (min-width: 768px) {
  .gallery {
    flex-direction: row;
    align-items: flex-start;
  }

  .thumbs {
    flex-direction: column;
  }
}
</style>
