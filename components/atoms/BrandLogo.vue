<script setup lang="ts">
// Geçici yazı logosu. Logo dosyası eklenince yalnızca bu bileşen değişir.
</script>

<template>
  <span class="logo">gratis</span>
</template>

<style scoped>
.logo {
  display: inline-block;
  padding: 2px 16px 6px;
  border-radius: 50%;
  background: var(--color-accent);
  color: var(--color-primary-dark);
  font-size: 26px;
  font-weight: 900;
  letter-spacing: -1px;
  line-height: 1.2;
}
</style>
