<script setup lang="ts">
import type { Review } from '~/types'

defineProps<{ review: Review }>()
</script>

<template>
  <article class="box">
    <header>
      <slot><strong>{{ review.authorName }}</strong></slot>
      <time :datetime="review.createdAt">{{ formatDate(review.createdAt) }}</time>
    </header>
    <RatingStars :rating="review.rating" />
    <p>{{ review.comment }}</p>
    <slot name="actions" />
  </article>
</template>

<style scoped>
header {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

time {
  flex: none;
  font-size: 13px;
}

p {
  margin: 8px 0 0;
  overflow-wrap: anywhere;
}
</style>
