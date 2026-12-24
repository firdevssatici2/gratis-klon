<script setup lang="ts">
import type { Brand } from '~/types'

const route = useRoute('markalar-slug')
const brand = await useRequiredCatalog<Brand>(`/brands/${route.params.slug}`)

usePageSeo(() => brand.value.name, () => `${brand.value.name} ürünleri ve fiyatları.`)
</script>

<template>
  <div class="container">
    <BreadcrumbNav :items="[{ label: 'Markalar', to: '/markalar' }, { label: brand.name }]" />
    <h1>{{ brand.name }}</h1>
    <ProductListing :base="{ brand: brand.slug }" />
  </div>
</template>
