<script setup lang="ts">
import type { Campaign } from '~/types'

const route = useRoute('kampanyalar-slug')
const campaign = await useRequiredCatalog<Campaign>(`/campaigns/${route.params.slug}`)

usePageSeo(() => campaign.value.title, () => campaign.value.description)
</script>

<template>
  <div class="container">
    <BreadcrumbNav :items="[{ label: 'Kampanyalar', to: '/kampanyalar' }, { label: campaign.title }]" />
    <h1>{{ campaign.title }}</h1>
    <p>{{ campaign.description }}</p>
    <ProductListing :base="{ category: campaign.category, brand: campaign.brand }" />
  </div>
</template>
