<script setup lang="ts">
// Arama, hesap, favori, sepet ve kategori menüsü 2. aşamada eklenecek.
</script>

<template>
  <header class="header">
    <div class="container">
      <NuxtLink to="/" aria-label="Ana sayfa">
        <BrandLogo />
      </NuxtLink>
    </div>
  </header>
</template>

<style scoped>
.header {
  padding-block: 16px;
  background: var(--color-primary);
}
</style>
