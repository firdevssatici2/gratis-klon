<script setup lang="ts">
import type { SearchSuggestions } from '~/types'

const menuOpen = ref(false)
const query = ref('')
const debouncedQuery = useDebounce(query)

const catalog = useCatalogStore()
const cart = useCartStore()
const favorites = useFavoritesStore()
const ui = useUiStore()
const auth = useAuthStore()
await callOnce('categories', () => catalog.loadCategories())
// Statik sayfa, API kapalıyken üretildiyse menü tarayıcıda tamamlanır.
onMounted(() => catalog.loadCategories())

const fetchCatalog = useCatalogFetch()
const suggestions = shallowRef<SearchSuggestions | null>(null)

watch(debouncedQuery, async (value) => {
  if (value.trim().length < 2) {
    suggestions.value = null
    return
  }
  // Öneriler yardımcı bilgidir; alınamazsa arama kutusu önerisiz çalışmaya devam eder.
  const response = await fetchCatalog<SearchSuggestions>('/search/suggestions', { q: value }).catch(() => null)
  // Geç gelen eski yanıt, yeni aramanın önerilerini ezmesin.
  if (value === debouncedQuery.value) suggestions.value = response
})

function search(text: string) {
  return navigateTo({ path: '/arama', query: { q: text } })
}
</script>

<template>
  <header>
    <div class="top">
      <div class="container top-row">
        <span>Öğrenci projesi · Gerçek satış yapılmaz</span>
        <nav aria-label="Kurumsal">
          <NuxtLink to="/sadakat-programi">Sadakat Programı</NuxtLink>
          <NuxtLink to="/markalar">Markalar</NuxtLink>
          <NuxtLink to="/kurumsal-satis">Kurumsal Satış</NuxtLink>
        </nav>
      </div>
    </div>

    <div class="main">
      <div class="container main-row">
        <BaseButton variant="ghost" class="hamburger" aria-label="Menüyü aç" @click="menuOpen = true">
          <BaseIcon name="menu" />
        </BaseButton>
        <NuxtLink to="/" aria-label="Ana sayfa" class="logo"><BrandLogo /></NuxtLink>
        <SearchBar v-model="query" :suggestions="suggestions" class="search" @submit="search" />
        <NuxtLink :to="auth.isLoggedIn ? '/hesabim' : '/giris'" class="account">
          <BaseIcon name="user" />
          <span v-if="auth.isLoggedIn"><strong>Hesabım</strong><br>{{ auth.user?.firstName }}</span>
          <span v-else><strong>Üye olun</strong><br>ya da Giriş Yapın</span>
        </NuxtLink>
        <div class="icons">
          <IconLink to="/kampanyalar" icon="megaphone" label="Kampanyalar" class="campaigns" />
          <IconLink to="/hesabim/favoriler" icon="heart" label="Favorilerim" :count="favorites.count" />
          <IconLink icon="basket" label="Sepetim" :count="cart.count" @click="ui.miniCartOpen = true" />
        </div>
      </div>
    </div>

    <CategoryMenu :categories="catalog.categories" class="categories" />
    <MobileMenu v-model:open="menuOpen" :categories="catalog.topCategories" />
  </header>
</template>

<style scoped>
.top {
  background: var(--color-primary-light);
  color: var(--color-surface);
  font-size: 12px;
  font-weight: 600;
}

.top-row {
  display: flex;
  justify-content: space-between;
  padding-block: 10px;
}

.top nav {
  display: none;
  gap: 24px;
}

.main {
  background: var(--color-primary);
  color: var(--color-surface);
}

.main-row {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 8px;
  padding-block: 12px;
}

.hamburger {
  padding: 0 10px;
}

.search {
  grid-column: 1 / -1;
  grid-row: 2;
}

.icons {
  display: flex;
  grid-column: 3;
  grid-row: 1;
}

.account {
  display: none;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border: 1px solid rgb(255 255 255 / 40%);
  border-radius: var(--radius-sm);
  font-size: 12px;
  line-height: 1.4;
  white-space: nowrap;
}

.campaigns,
.categories {
  display: none;
}

@media (min-width: 768px) {
  .top nav {
    display: flex;
  }

  .main-row {
    grid-template-columns: auto auto 1fr auto auto;
    gap: 16px;
  }

  .search {
    grid-column: 3;
    grid-row: 1;
  }

  .account {
    display: flex;
    grid-column: 4;
  }

  .icons {
    grid-column: 5;
  }

  .campaigns {
    display: grid;
  }
}

@media (min-width: 1024px) {
  .hamburger {
    display: none;
  }

  .main-row {
    grid-template-columns: auto minmax(0, 660px) 1fr auto;
    padding-block: 16px;
  }

  .search {
    grid-column: 2;
  }

  .account {
    grid-column: 3;
    justify-self: end;
  }

  .icons {
    grid-column: 4;
  }

  .categories {
    display: block;
  }
}
</style>
