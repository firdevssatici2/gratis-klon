<script setup lang="ts">
import type { Banner, Campaign, Paginated, Product } from '~/types'

const catalog = useCatalogStore()

const [banners, campaigns, makeup, skincare, perfume] = await Promise.all([
  useCatalog<Banner[]>('/banners'),
  useCatalog<Campaign[]>('/campaigns'),
  useCatalog<Paginated<Product>>('/products', { category: 'makyaj', sort: 'rating', pageSize: 10 }),
  useCatalog<Paginated<Product>>('/products', { category: 'cilt-bakim', sort: 'rating', pageSize: 5 }),
  useCatalog<Paginated<Product>>('/products', { category: 'parfum-deodorant', sort: 'rating', pageSize: 5 }),
])

const sections = computed(() => [
  { title: 'Makyajda öne çıkanlar', to: '/kategori/makyaj', request: makeup },
  { title: 'Cilt bakım rutini', to: '/kategori/cilt-bakim', request: skincare },
  { title: 'Parfüm ve deodorant', to: '/kategori/parfum-deodorant', request: perfume },
].map(({ title, to, request }) => ({
  title,
  to,
  products: request.data.value?.items ?? [],
  loading: request.status.value === 'pending',
  failed: Boolean(request.error.value),
  retry: () => request.refresh(),
})))

usePageSeo('Ana Sayfa', 'Kozmetik ve kişisel bakım mağazası ön yüz klonu, öğrenci projesi.')
</script>

<template>
  <div class="container home">
    <h1 class="visually-hidden">Gratis Klonu</h1>
    <HeroCarousel v-if="banners.data.value?.length" :banners="banners.data.value" />

    <nav v-if="catalog.topCategories.length" class="tiles" aria-label="Kategorilere göz at">
      <CategoryTile v-for="category in catalog.topCategories" :key="category.id" :name="category.name" :image="category.image" :to="`/kategori/${category.slug}`" />
    </nav>

    <section v-if="campaigns.data.value?.length">
      <SectionHeading title="Kampanyalar" to="/kampanyalar" />
      <div class="campaigns">
        <PromoCard v-for="campaign in campaigns.data.value.slice(0, 3)" :key="campaign.id" :title="campaign.title" :description="campaign.description" :tone="campaign.tone" :image="campaign.image" :to="`/kampanyalar/${campaign.slug}`" />
      </div>
    </section>

    <section v-for="section in sections" :key="section.to">
      <SectionHeading :title="section.title" :to="section.to" />
      <ProductGrid :products="section.products" :loading="section.loading" :failed="section.failed" @retry="section.retry" />
    </section>
  </div>
</template>

<style scoped>
.home {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 40px;
  padding-block: 24px;
}

.tiles {
  display: grid;
  grid-auto-columns: 96px;
  grid-auto-flow: column;
  gap: 12px;
  padding-bottom: 8px;
  overflow-x: auto;
}

.campaigns {
  display: grid;
  gap: 16px;
}

@media (min-width: 1024px) {
  .tiles {
    grid-template-columns: repeat(7, 1fr);
    grid-auto-flow: row;
    gap: 24px 12px;
  }

  .campaigns {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
