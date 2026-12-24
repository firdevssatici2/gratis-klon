<script setup lang="ts">
import type { BannerTone } from '~/types'

const { image = '', size = 'md', cta = 'İncele' } = defineProps<{
  title: string
  description: string
  to: string
  tone: BannerTone
  image?: string
  size?: 'md' | 'lg'
  cta?: string
}>()
</script>

<template>
  <NuxtLink :to="to" class="promo" :class="[tone, size]">
    <div>
      <h2>{{ title }}</h2>
      <p>{{ description }}</p>
      <span class="cta">{{ cta }} <BaseIcon name="right" :size="14" /></span>
    </div>
    <span v-if="image" class="picture"><BaseImage :src="image" alt="" :eager="size === 'lg'" /></span>
  </NuxtLink>
</template>

<style scoped>
.promo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 100%;
  padding: 24px;
  border-radius: var(--radius-md);
}

.purple {
  background: linear-gradient(120deg, var(--color-primary-dark), var(--color-primary-light));
  color: var(--color-surface);
}

.pink { background: linear-gradient(120deg, #f7cfe6, #fdeef7); }
.yellow { background: linear-gradient(120deg, var(--color-accent), #fff6a8); }

h2 {
  margin: 0;
  font-size: 22px;
  line-height: 1.2;
}

p {
  margin: 8px 0 16px;
}

.cta {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-weight: 700;
}

.picture {
  flex: none;
  width: 110px;
  overflow: hidden;
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.lg {
  min-height: 220px;
  padding: 32px 56px;
}

@media (min-width: 768px) {
  .lg { min-height: 380px; }
  .lg h2 { font-size: 48px; }
  .lg p { font-size: 20px; }
  .lg .picture { width: 300px; }
}
</style>
