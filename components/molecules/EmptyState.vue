<script setup lang="ts">
import type { IconName } from '~/components/atoms/BaseIcon.vue'

const { icon = 'search', description = '', alert = false } = defineProps<{
  title: string
  icon?: IconName
  description?: string
  /** Hata mesajıysa ekran okuyucuya hemen duyurulur. */
  alert?: boolean
}>()
</script>

<template>
  <div class="empty" :role="alert ? 'alert' : undefined">
    <BaseIcon :name="icon" :size="48" />
    <h2>{{ title }}</h2>
    <p v-if="description">{{ description }}</p>
    <slot />
  </div>
</template>

<style scoped>
.empty {
  display: grid;
  justify-items: center;
  gap: 8px;
  padding: 48px 16px;
  text-align: center;
}

h2,
p {
  margin: 0;
}

h2 {
  font-size: 20px;
}
</style>
