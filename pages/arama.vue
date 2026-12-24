<script setup lang="ts">
const route = useRoute()
const query = computed(() => typeof route.query.q === 'string' ? route.query.q.trim() : '')

usePageSeo(() => query.value ? `"${query.value}" araması` : 'Arama', 'Ürün, kategori ve marka arama sonuçları.')
</script>

<template>
  <div class="container">
    <BreadcrumbNav :items="[{ label: 'Arama' }]" />
    <template v-if="query">
      <h1>"{{ query }}" için sonuçlar</h1>
      <ProductListing :base="{ q: query }" />
    </template>
    <EmptyState v-else title="Ne aramıştın?" description="Yukarıdaki kutuya ürün, kategori veya marka yaz." />
  </div>
</template>
