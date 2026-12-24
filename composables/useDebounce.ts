import type { Ref } from 'vue'

/** Değer, son değişiklikten `delay` ms sonra güncellenir. Her tuşta istek atmamak için kullanılır. */
export function useDebounce<T>(source: Ref<T>, delay = 300): Readonly<Ref<T>> {
  const debounced = shallowRef(source.value)
  let timer: ReturnType<typeof setTimeout> | undefined

  watch(source, (value) => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      debounced.value = value
    }, delay)
  })
  onScopeDispose(() => clearTimeout(timer))

  return debounced
}
