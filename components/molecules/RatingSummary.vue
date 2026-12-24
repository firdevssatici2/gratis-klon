<script setup lang="ts">
defineProps<{ rating: number, reviewCount: number }>()
</script>

<template>
  <span class="summary">
    <RatingStars :rating="rating" />
    <span>({{ reviewCount.toLocaleString('tr-TR') }})</span>
  </span>
</template>

<style scoped>
.summary {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
}
</style>
