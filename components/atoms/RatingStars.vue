<script setup lang="ts">
const { rating } = defineProps<{ rating: number }>()
const percent = computed(() => `${Math.min(Math.max(rating, 0), 5) * 20}%`)
</script>

<template>
  <span class="stars" role="img" :aria-label="`5 üzerinden ${rating.toLocaleString('tr-TR')} puan`">
    <span class="filled" :style="{ width: percent }">★★★★★</span>
    <span>★★★★★</span>
  </span>
</template>

<style scoped>
.stars {
  position: relative;
  display: inline-block;
  color: #d9d9d9;
  line-height: 1;
  white-space: nowrap;
}

.filled {
  position: absolute;
  inset: 0 auto 0 0;
  overflow: hidden;
  color: #f8b900;
}
</style>
