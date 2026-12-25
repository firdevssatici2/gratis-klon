<script setup lang="ts">
usePageSeo('Ürün Kataloğu', 'Tüm ana kategoriler ve alt kategoriler tek sayfada.')

const catalog = useCatalogStore()
await callOnce('categories', () => catalog.loadCategories())
</script>

<template>
  <InfoPage title="Ürün Kataloğu" intro="Bütün kategorilere tek sayfadan ulaş.">
    <EmptyState v-if="!catalog.topCategories.length" alert title="Kategoriler yüklenemedi" description="Biraz sonra tekrar dene." />
    <div class="stack two-columns">
      <article v-for="category in catalog.topCategories" :key="category.id" class="box row">
        <CategoryTile :name="category.name" :image="category.image" :to="`/kategori/${category.slug}`" />
        <p>
          <NuxtLink v-for="child in catalog.childrenOf(category.id).slice(0, 8)" :key="child.id" :to="`/kategori/${child.slug}`">{{ child.name }}</NuxtLink>
        </p>
      </article>
    </div>
  </InfoPage>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr);
  gap: 16px;
}

p {
  display: flex;
  flex-wrap: wrap;
  align-content: start;
  gap: 4px 16px;
  margin: 0;
  font-size: 14px;
}

p a:hover {
  text-decoration: underline;
}
</style>
