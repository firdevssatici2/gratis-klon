<script setup lang="ts">
import type { Category } from '~/types'

const route = useRoute('kategori-slug')
const category = await useRequiredCatalog<Category>(`/categories/${route.params.slug}`)

const catalog = useCatalogStore()
const parent = computed(() => catalog.topCategories.find(item => item.id === category.value.parentId))
const children = computed(() => catalog.childrenOf(category.value.id))
const crumbs = computed(() => [
  ...(parent.value ? [{ label: parent.value.name, to: `/kategori/${parent.value.slug}` }] : []),
  { label: category.value.name },
])

usePageSeo(() => category.value.name, () => `${category.value.name} ürünleri, fiyatları ve markaları.`)
</script>

<template>
  <div class="container">
    <BreadcrumbNav :items="crumbs" />
    <h1>{{ category.name }}</h1>
    <nav v-if="children.length" class="children" aria-label="Alt kategoriler">
      <NuxtLink v-for="child in children" :key="child.id" :to="`/kategori/${child.slug}`">{{ child.name }}</NuxtLink>
    </nav>
    <ProductListing :base="{ category: category.slug }" />
  </div>
</template>

<style scoped>
.children {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
  padding-bottom: 4px;
  overflow-x: auto;
}

.children a {
  flex: none;
  padding: 8px 14px;
  border: 1px solid var(--color-primary-light);
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
}

.children a:hover {
  background: var(--color-primary-soft);
}
</style>
