<script setup lang="ts">
import type { ApiResponse, Category } from '~/types'

const { public: { apiBase } } = useRuntimeConfig()

// 1. aşama: Nuxt -> Express bağlantısını doğrular. Asıl ana sayfa 3. aşamada gelecek.
const { data, status, error } = await useFetch<ApiResponse<Category[]>>('/categories', { baseURL: apiBase })
const categories = computed(() => data.value?.success ? data.value.data : [])

useSeoMeta({
  title: 'Ana Sayfa',
  description: 'Kozmetik ve kişisel bakım mağazası ön yüz klonu, öğrenci projesi.',
  ogTitle: 'Gratis Klonu (Öğrenci Projesi)',
  ogDescription: 'Kozmetik ve kişisel bakım mağazası ön yüz klonu, öğrenci projesi.',
})
</script>

<template>
  <section class="container home">
    <h1>Kategoriler</h1>
    <p v-if="status === 'pending'">Yükleniyor…</p>
    <p v-else-if="error" role="alert">Kategoriler alınamadı. API çalışıyor mu? (npm run api)</p>
    <p v-else-if="!categories.length">Henüz kategori yok.</p>
    <ul v-else>
      <li v-for="category in categories" :key="category.id">{{ category.name }}</li>
    </ul>
  </section>
</template>

<style scoped>
.home {
  padding-block: 24px;
}

ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 12px;
  padding: 0;
  list-style: none;
}

li {
  padding: 16px;
  border-radius: var(--radius-md);
  background: var(--color-primary-soft);
  font-weight: 600;
}
</style>
