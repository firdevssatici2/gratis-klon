<script setup lang="ts">
usePageSeo('Site Haritası', 'Sitedeki bütün sayfaların listesi.')

const catalog = useCatalogStore()
await callOnce('categories', () => catalog.loadCategories())

const groups = computed<LinkGroup[]>(() => [
  { title: 'Kategoriler', links: catalog.topCategories.map(category => ({ label: category.name, to: `/kategori/${category.slug}` })) },
  ...SITE_LINKS,
  { title: 'Yardım konuları', links: HELP_TOPICS.map(topic => ({ label: topic.title, to: `/yardim-ve-destek/${topic.slug}` })) },
  {
    title: 'Hesap',
    links: [
      { label: 'Giriş yap', to: '/giris' },
      { label: 'Üye ol', to: '/kayit' },
      { label: 'Sepetim', to: '/sepet' },
      { label: 'Siparişlerim', to: '/hesabim/siparisler' },
      { label: 'Favorilerim', to: '/hesabim/favoriler' },
    ],
  },
])
</script>

<template>
  <InfoPage title="Site Haritası">
    <div class="groups">
      <section v-for="group in groups" :key="group.title">
        <h2>{{ group.title }}</h2>
        <ul>
          <li v-for="link in group.links" :key="link.to"><NuxtLink :to="link.to">{{ link.label }}</NuxtLink></li>
        </ul>
      </section>
    </div>
  </InfoPage>
</template>

<style scoped>
.groups {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 24px;
}

h2 {
  margin: 0 0 8px;
  font-size: 18px;
}

ul {
  margin: 0;
  padding: 0;
  line-height: 2;
  list-style: none;
}

a:hover {
  text-decoration: underline;
}
</style>
