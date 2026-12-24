<script setup lang="ts">
import type { Brand } from '~/types'

const { data: brands, status, error, refresh } = await useCatalog<Brand[]>('/brands')
const filter = ref('')

/** Markalar baş harfe göre gruplanır; rakamla başlayanlar "0-9" altında toplanır. */
const groups = computed(() => {
  const term = filter.value.trim().toLocaleLowerCase('tr')
  const map = new Map<string, Brand[]>()
  for (const brand of brands.value ?? []) {
    if (!brand.name.toLocaleLowerCase('tr').includes(term)) continue
    const first = brand.name.charAt(0).toLocaleUpperCase('tr')
    const letter = /\d/.test(first) ? '0-9' : first
    map.set(letter, [...(map.get(letter) ?? []), brand])
  }
  return [...map].sort(([a], [b]) => a.localeCompare(b, 'tr'))
})

usePageSeo('Markalar', 'Mağazadaki tüm kozmetik ve kişisel bakım markaları.')
</script>

<template>
  <div class="container">
    <BreadcrumbNav :items="[{ label: 'Markalar' }]" />
    <h1>Markalar</h1>
    <EmptyState v-if="error" alert title="Markalar yüklenemedi"><BaseButton @click="refresh()">Tekrar dene</BaseButton></EmptyState>
    <BaseSpinner v-else-if="status === 'pending'" />
    <template v-else>
      <BaseInput v-model="filter" type="search" placeholder="Marka ara" aria-label="Marka ara" class="filter" />
      <EmptyState v-if="!groups.length" title="Marka bulunamadı" />
      <section v-for="[letter, items] in groups" :key="letter" class="group">
        <h2>{{ letter }}</h2>
        <ul>
          <li v-for="brand in items" :key="brand.id"><NuxtLink :to="`/markalar/${brand.slug}`">{{ brand.name }}</NuxtLink></li>
        </ul>
      </section>
    </template>
  </div>
</template>

<style scoped>
.filter {
  max-width: 400px;
}

.group {
  display: grid;
  grid-template-columns: 56px 1fr;
  padding-block: 16px;
  border-bottom: 1px solid var(--color-border);
}

h2 {
  margin: 0;
  color: var(--color-primary);
}

ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 8px;
  margin: 0;
  padding: 4px 0;
  list-style: none;
}

a:hover {
  text-decoration: underline;
}
</style>
