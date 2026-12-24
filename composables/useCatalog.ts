import type { ComputedRef, MaybeRefOrGetter } from 'vue'
import type { ApiResponse } from '~/types'

type QueryValue = string | number | undefined
type CatalogQuery = Record<string, QueryValue>

/** Express API'ye istek atar ve yanıttaki `data` alanını açar. */
export function useCatalogFetch() {
  const { public: { apiBase } } = useRuntimeConfig()

  return async <T>(path: string, query?: CatalogQuery): Promise<T> => {
    const response = await $fetch<ApiResponse<T>>(path, { baseURL: apiBase, query })
    if (!response.success) throw createError({ statusCode: 500, statusMessage: response.error.code })
    return response.data
  }
}

/** Sayfa verisi: sunucuda çekilir, tarayıcıda yeniden istenmez. Adres veya sorgu değişince yenilenir. */
export function useCatalog<T>(path: MaybeRefOrGetter<string>, query?: MaybeRefOrGetter<CatalogQuery>) {
  const fetchCatalog = useCatalogFetch()
  const key = computed(() => `catalog:${toValue(path)}:${JSON.stringify(toValue(query) ?? {})}`)
  return useAsyncData(key, () => fetchCatalog<T>(toValue(path), toValue(query)))
}

/** Sayfanın onsuz açılamayacağı veri. Bulunamazsa 404, API kapalıysa genel hata sayfası açılır. */
export async function useRequiredCatalog<T>(path: string): Promise<ComputedRef<T>> {
  const { data, error } = await useCatalog<T>(path)
  if (error.value || !data.value) {
    throw createError({ statusCode: error.value?.statusCode ?? 500, statusMessage: 'Catalog request failed', fatal: true })
  }
  // Nuxt'ın "pick" seçeneği kullanılmadığı için gelen veri T'nin tamamıdır.
  const loaded = data.value as T
  return computed(() => (data.value as T | null | undefined) ?? loaded)
}
