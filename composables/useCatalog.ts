import type { MaybeRefOrGetter } from 'vue'
import type { ApiResponse } from '~/types'

type QueryValue = string | number | undefined

/** Express API'den veri çeker ve yanıttaki `data` alanını açar. */
export function useCatalog<T>(path: MaybeRefOrGetter<string>, query?: MaybeRefOrGetter<Record<string, QueryValue>>) {
  const { public: { apiBase } } = useRuntimeConfig()
  const key = computed(() => `catalog:${toValue(path)}:${JSON.stringify(toValue(query) ?? {})}`)

  return useAsyncData(key, async () => {
    const response = await $fetch<ApiResponse<T>>(toValue(path), { baseURL: apiBase, query: toValue(query) })
    if (!response.success) throw createError({ statusCode: 500, statusMessage: response.error.code })
    return response.data
  })
}
