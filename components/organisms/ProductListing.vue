<script setup lang="ts">
import type { ListingBase } from '~/composables/useListing'
import type { ListingFilters } from '~/types'

const { base } = defineProps<{ base: ListingBase }>()

const { filters, sort, page, facets, products, total, totalPages, loading, failed, retry } = await useListing(() => base)

const drawerOpen = ref(false)
const top = useTemplateRef('top')

const emptyFacets = { categories: [], brands: [], minPrice: 0, maxPrice: 0 }
const nameOf = (slug: string, options: { slug: string, name: string }[] = []) => options.find(option => option.slug === slug)?.name ?? slug

/** Seçili filtreler; her biri tek tıkla kaldırılabilir. */
const chips = computed(() => {
  const { categories, brands, minPrice, maxPrice } = filters.value
  const chip = (key: string, label: string, changes: Partial<ListingFilters>) => ({ key, label, remove: () => {
    filters.value = { ...filters.value, ...changes }
  } })
  return [
    ...categories.map(slug => chip(`k-${slug}`, nameOf(slug, facets.value?.categories), { categories: categories.filter(item => item !== slug) })),
    ...brands.map(slug => chip(`m-${slug}`, nameOf(slug, facets.value?.brands), { brands: brands.filter(item => item !== slug) })),
    ...(minPrice || maxPrice ? [chip('fiyat', `${minPrice || 0} – ${maxPrice || '…'} TL`, { minPrice: '', maxPrice: '' })] : []),
  ]
})

function clearFilters() {
  filters.value = { categories: [], brands: [], minPrice: '', maxPrice: '' }
}

watch(page, () => top.value?.scrollIntoView({ behavior: 'smooth' }))
</script>

<template>
  <div ref="top" class="listing">
    <aside class="sidebar" aria-label="Filtreler">
      <FilterPanel v-model="filters" :facets="facets ?? emptyFacets" />
    </aside>

    <div>
      <div class="toolbar">
        <span aria-live="polite">{{ loading ? 'Yükleniyor…' : `${total.toLocaleString('tr-TR')} ürün` }}</span>
        <BaseButton variant="outline" class="filter-button" @click="drawerOpen = true">
          <BaseIcon name="filter" :size="18" /> Filtrele
          <BaseBadge v-if="chips.length">{{ chips.length }}</BaseBadge>
        </BaseButton>
        <SortSelect v-model="sort" />
      </div>

      <div v-if="chips.length" class="chips">
        <BaseTag v-for="item in chips" :key="item.key" :remove-label="`${item.label} filtresini kaldır`" @remove="item.remove">{{ item.label }}</BaseTag>
        <button type="button" class="clear" @click="clearFilters">Temizle</button>
      </div>

      <ProductGrid :products="products" :loading="loading" :failed="failed" :columns="4" :skeletons="8" @retry="retry" />
      <PaginationNav v-model:page="page" :total-pages="totalPages" />
    </div>

    <OverlayPanel v-model:open="drawerOpen" title="Filtreler" placement="left">
      <FilterPanel v-model="filters" :facets="facets ?? emptyFacets" />
      <template #footer>
        <BaseButton block @click="drawerOpen = false">{{ total.toLocaleString('tr-TR') }} ürünü göster</BaseButton>
      </template>
    </OverlayPanel>
  </div>
</template>

<style scoped>
.listing {
  scroll-margin-top: 16px;
}

.sidebar {
  display: none;
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.toolbar > span {
  flex: 1 0 100%;
}

.toolbar > :not(span) {
  flex: 1;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.clear {
  border: 0;
  background: none;
  color: var(--color-primary);
  font: inherit;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}

@media (min-width: 768px) {
  .toolbar > span {
    flex: 1;
  }

  .toolbar > :not(span) {
    flex: none;
  }
}

@media (min-width: 1024px) {
  .listing {
    display: grid;
    grid-template-columns: 240px minmax(0, 1fr);
    gap: 32px;
  }

  .sidebar {
    display: block;
  }

  .toolbar > .filter-button {
    display: none;
  }
}
</style>
