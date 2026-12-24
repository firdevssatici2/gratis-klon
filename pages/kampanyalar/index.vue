<script setup lang="ts">
import type { Campaign } from '~/types'

const { data: campaigns, status, error, refresh } = await useCatalog<Campaign[]>('/campaigns')

usePageSeo('Kampanyalar', 'Güncel kampanyalar ve fırsatlar.')
</script>

<template>
  <div class="container">
    <BreadcrumbNav :items="[{ label: 'Kampanyalar' }]" />
    <h1>Kampanyalar</h1>
    <EmptyState v-if="error" alert title="Kampanyalar yüklenemedi"><BaseButton @click="refresh()">Tekrar dene</BaseButton></EmptyState>
    <BaseSpinner v-else-if="status === 'pending'" />
    <EmptyState v-else-if="!campaigns?.length" icon="megaphone" title="Şu an kampanya yok" />
    <div v-else class="grid">
      <PromoCard v-for="campaign in campaigns" :key="campaign.id" :title="campaign.title" :description="campaign.description" :tone="campaign.tone" :image="campaign.image" :to="`/kampanyalar/${campaign.slug}`" />
    </div>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  gap: 16px;
}

@media (min-width: 768px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .grid { grid-template-columns: repeat(3, 1fr); }
}
</style>
