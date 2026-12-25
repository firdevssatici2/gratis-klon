<script setup lang="ts">
// Hesap alt sayfalarının ortak çerçevesi: `pages/hesabim/` içindekiler <NuxtPage> yerinde açılır.
definePageMeta({ layout: false, middleware: 'auth' })
</script>

<template>
  <NuxtLayout name="account">
    <template #menu><AccountMenu /></template>
    <NuxtPage />
  </NuxtLayout>
</template>
