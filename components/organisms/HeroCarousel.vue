<script setup lang="ts">
import type { Banner } from '~/types'

const { banners } = defineProps<{ banners: Banner[] }>()

const INTERVAL = 6000
const index = ref(0)
const paused = ref(false)
let timer: ReturnType<typeof setInterval> | undefined

function go(step: number) {
  index.value = (index.value + step + banners.length) % banners.length
}

onMounted(() => {
  // Hareketi azaltmayı seçen kullanıcılarda afişler kendiliğinden değişmez.
  if (banners.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => {
    if (!paused.value) go(1)
  }, INTERVAL)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <section class="hero" aria-label="Öne çıkanlar" aria-roledescription="carousel" @mouseenter="paused = true" @mouseleave="paused = false" @focusin="paused = true" @focusout="paused = false">
    <div class="track" :style="{ transform: `translateX(-${index * 100}%)` }">
      <div v-for="(banner, position) in banners" :key="banner.id" class="slide" :inert="position !== index">
        <PromoCard :title="banner.title" :description="banner.subtitle" :image="banner.image" :tone="banner.tone" :to="banner.href" size="lg" cta="Alışverişe başla" />
      </div>
    </div>
    <template v-if="banners.length > 1">
      <button type="button" class="arrow left" aria-label="Önceki afiş" @click="go(-1)"><BaseIcon name="left" /></button>
      <button type="button" class="arrow right" aria-label="Sonraki afiş" @click="go(1)"><BaseIcon name="right" /></button>
      <div class="dots">
        <button v-for="(banner, position) in banners" :key="banner.id" type="button" :aria-label="`${position + 1}. afiş`" :aria-current="position === index" @click="index = position" />
      </div>
    </template>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius-md);
}

.track {
  display: flex;
  transition: transform 0.5s;
}

.slide {
  flex: 0 0 100%;
}

.arrow {
  position: absolute;
  top: 50%;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgb(255 255 255 / 85%);
  color: var(--color-primary);
  cursor: pointer;
  translate: 0 -50%;
}

.left { left: 8px; }
.right { right: 8px; }

.dots {
  position: absolute;
  bottom: 8px;
  left: 50%;
  display: flex;
  translate: -50%;
}

.dots button {
  width: 24px;
  height: 24px;
  padding: 8px;
  border: 0;
  background: rgb(255 255 255 / 60%) content-box;
  border-radius: 12px;
  cursor: pointer;
}

.dots button[aria-current='true'] {
  background-color: var(--color-surface);
  width: 40px;
}

@media (prefers-reduced-motion: reduce) {
  .track { transition: none; }
}
</style>
