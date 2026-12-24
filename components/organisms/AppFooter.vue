<script setup lang="ts">
import type { Category } from '~/types'

const { data: categories } = await useCatalog<Category[]>('/categories')

const columns = computed(() => [
  {
    title: 'Kategoriler',
    links: (categories.value ?? [])
      .filter(category => category.parentId === null)
      .map(category => ({ label: category.name, to: `/kategori/${category.slug}` })),
  },
  {
    title: 'Keşfet',
    links: [
      { label: 'Kampanyalar', to: '/kampanyalar' },
      { label: 'Markalar', to: '/markalar' },
      { label: 'Mağazalarımız', to: '/magazalarimiz' },
      { label: 'Sadakat Programı', to: '/sadakat-programi' },
      { label: 'Ürün Kataloğu', to: '/katalog' },
    ],
  },
  {
    title: 'Kurumsal',
    links: [
      { label: 'Hakkımızda', to: '/hakkimizda' },
      { label: 'İletişim', to: '/iletisim' },
      { label: 'Kurumsal Satış', to: '/kurumsal-satis' },
      { label: 'Gizlilik ve Çerez', to: '/gizlilik-ve-cerez' },
      { label: 'Kullanım Koşulları', to: '/kullanim-kosullari' },
      { label: 'KVKK Aydınlatma Metni', to: '/kvkk' },
    ],
  },
  {
    title: 'Yardım',
    links: [
      { label: 'Yardım ve Destek', to: '/yardim-ve-destek' },
      { label: 'İade ve Değişim', to: '/iade-ve-degisim' },
      { label: 'Gratis Kart Sözleşmesi', to: '/gratis-kart-sozlesmesi' },
      { label: 'Yorum Esasları', to: '/yorum-esaslari' },
      { label: 'Site Haritası', to: '/site-haritasi' },
    ],
  },
])
</script>

<template>
  <footer class="footer">
    <div class="container columns">
      <section v-for="column in columns" :key="column.title">
        <h2>{{ column.title }}</h2>
        <ul>
          <li v-for="link in column.links" :key="link.to">
            <NuxtLink :to="link.to">{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </section>
    </div>
    <div class="note">
      <p class="container">
        Bu site bir öğrenci projesidir; Gratis ile resmi bir bağı yoktur.
        Gerçek satış yapılmaz, gerçek kişisel bilgi veya kart bilgisi girmeyin.
      </p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: 48px;
  border-top: 1px solid var(--color-border);
  background: var(--color-surface-muted);
  font-size: 14px;
}

.columns {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  padding-block: 32px;
}

h2 {
  margin: 0 0 12px;
  font-size: 16px;
}

ul {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

li a:hover {
  text-decoration: underline;
}

.note {
  background: var(--color-primary-dark);
  color: var(--color-surface);
  font-size: 13px;
}

.note p {
  margin-block: 0;
  padding-block: 16px;
}

@media (min-width: 768px) {
  .columns {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
