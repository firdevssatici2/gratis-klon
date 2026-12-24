<script setup lang="ts">
import type { Paginated, Product } from '~/types'

// Afiş alanı ve diğer bölümler 3. aşamada eklenecek.
const [makeup, perfume] = await Promise.all([
  useCatalog<Paginated<Product>>('/products', { category: 'makyaj', pageSize: 10 }),
  useCatalog<Paginated<Product>>('/products', { category: 'parfum-deodorant', pageSize: 5 }),
])

const sections = computed(() => [
  { title: 'Makyajda öne çıkanlar', to: '/kategori/makyaj', request: makeup },
  { title: 'Parfüm ve deodorant', to: '/kategori/parfum-deodorant', request: perfume },
].map(({ title, to, request }) => ({
  title,
  to,
  products: request.data.value?.items ?? [],
  loading: request.status.value === 'pending',
  failed: Boolean(request.error.value),
  retry: () => request.refresh(),
})))

useSeoMeta({
  title: 'Ana Sayfa',
  description: 'Kozmetik ve kişisel bakım mağazası ön yüz klonu, öğrenci projesi.',
  ogTitle: 'Gratis Klonu (Öğrenci Projesi)',
  ogDescription: 'Kozmetik ve kişisel bakım mağazası ön yüz klonu, öğrenci projesi.',
})
</script>

<template>
  <div class="container home">
    <h1 class="visually-hidden">Gratis Klonu</h1>
    <section v-for="section in sections" :key="section.to">
      <SectionHeading :title="section.title" :to="section.to" />
      <ProductGrid :products="section.products" :loading="section.loading" :failed="section.failed" @retry="section.retry" />
    </section>
  </div>
</template>

<style scoped>
.home {
  display: grid;
  gap: 40px;
  padding-block: 24px;
}
</style>
