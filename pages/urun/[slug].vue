<script setup lang="ts">
import type { Product, ProductDetail } from '~/types'

const route = useRoute('urun-slug')
const product = await useRequiredCatalog<ProductDetail>(`/products/${route.params.slug}`)
const { data: similar, status, error, refresh } = await useCatalog<Product[]>(`/products/${route.params.slug}/similar`)

const crumbs = computed(() => {
  const { parentCategory, category, name } = product.value
  return [
    ...(parentCategory ? [{ label: parentCategory.name, to: `/kategori/${parentCategory.slug}` }] : []),
    { label: category.name, to: `/kategori/${category.slug}` },
    { label: name },
  ]
})

usePageSeo(() => product.value.name, () => product.value.description, () => product.value.images[0])
</script>

<template>
  <div class="container">
    <BreadcrumbNav :items="crumbs" />
    <ProductPurchase :product="product">
      <template #title>
        <div>
          <NuxtLink :to="`/markalar/${product.brand.slug}`" class="brand">{{ product.brand.name }}</NuxtLink>
          <h1>{{ product.name }}</h1>
        </div>
      </template>
      <ul class="notes">
        <li><BaseIcon name="check" :size="18" /> 500 TL ve üzeri siparişlerde kargo ücretsiz</li>
        <li><BaseIcon name="check" :size="18" /> 14 gün içinde iade</li>
      </ul>
    </ProductPurchase>

    <section class="section">
      <h2>Ürün açıklaması</h2>
      <p>{{ product.description }}</p>
    </section>

    <ProductReviews :key="product.id" :product="product" class="section" />

    <section class="section">
      <SectionHeading title="Benzer ürünler" :to="`/kategori/${product.category.slug}`" />
      <ProductGrid :products="(similar ?? []).slice(0, 10)" :loading="status === 'pending'" :failed="Boolean(error)" @retry="refresh()" />
    </section>
  </div>
</template>

<style scoped>
h1 {
  margin: 4px 0 0;
  font-size: 24px;
  line-height: 1.3;
}

.brand {
  color: var(--color-primary);
  font-weight: 700;
}

.notes {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 16px;
  border-radius: var(--radius-md);
  background: var(--color-surface-muted);
  font-size: 14px;
  list-style: none;
}

.notes li {
  display: flex;
  align-items: center;
  gap: 8px;
}

.section {
  margin-top: 40px;
}
</style>
