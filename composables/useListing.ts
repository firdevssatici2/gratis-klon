import type { MaybeRefOrGetter } from 'vue'
import type { ListingFilters, Paginated, Product, ProductFacets, ProductSort } from '~/types'

const PAGE_SIZE = 20
const SORTS: readonly ProductSort[] = ['recommended', 'price-asc', 'price-desc', 'rating']

/** Sayfanın sabit süzgeci: örneğin kategori sayfasında { category: 'makyaj' } */
export interface ListingBase {
  q?: string
  category?: string
  brand?: string
}

/**
 * Filtre, sıralama ve sayfa numarasını adres çubuğunda tutar; böylece bağlantı
 * paylaşılabilir ve tarayıcının geri düğmesi çalışır.
 */
export async function useListing(base: MaybeRefOrGetter<ListingBase>) {
  const route = useRoute()

  const param = (name: string) => {
    const value = route.query[name]
    return typeof value === 'string' ? value : ''
  }
  const list = (name: string) => param(name).split(',').filter(Boolean)
  const lira = (name: string) => /^\d{1,7}$/.test(param(name)) ? param(name) : ''

  function update(changes: Record<string, string>) {
    const query = { ...route.query, ...changes }
    return navigateTo({ query: Object.fromEntries(Object.entries(query).filter(([, value]) => value)) })
  }

  const filters = computed<ListingFilters>({
    get: () => ({ categories: list('kategori'), brands: list('marka'), minPrice: lira('min'), maxPrice: lira('max') }),
    set: value => void update({
      kategori: value.categories.join(','),
      marka: value.brands.join(','),
      min: value.minPrice,
      max: value.maxPrice,
      sayfa: '',
    }),
  })
  const sort = computed<ProductSort>({
    get: () => SORTS.find(item => item === param('sirala')) ?? 'recommended',
    set: value => void update({ sirala: value === 'recommended' ? '' : value, sayfa: '' }),
  })
  const page = computed<number>({
    get: () => Math.max(1, Number.parseInt(param('sayfa'), 10) || 1),
    set: value => void update({ sayfa: value > 1 ? String(value) : '' }),
  })

  const query = computed(() => {
    const { q, category, brand } = toValue(base)
    const { categories, brands, minPrice, maxPrice } = filters.value
    return {
      q,
      category: categories.join(',') || category,
      brand: brands.join(',') || brand,
      minPrice: minPrice ? Number(minPrice) * 100 : undefined,
      maxPrice: maxPrice ? Number(maxPrice) * 100 : undefined,
      sort: sort.value,
      page: page.value,
      pageSize: PAGE_SIZE,
    }
  })

  // Seçenekler sabit süzgeçten hesaplanır; bir marka seçilince diğerleri listeden kaybolmaz.
  const [products, facets] = await Promise.all([
    useCatalog<Paginated<Product>>('/products', query),
    useCatalog<ProductFacets>('/products/facets', () => ({ ...toValue(base) })),
  ])

  return {
    filters,
    sort,
    page,
    facets: facets.data,
    products: computed(() => products.data.value?.items ?? []),
    total: computed(() => products.data.value?.meta.totalItems ?? 0),
    totalPages: computed(() => products.data.value?.meta.totalPages ?? 0),
    loading: computed(() => products.status.value === 'pending'),
    failed: computed(() => Boolean(products.error.value)),
    retry: () => products.refresh(),
  }
}
