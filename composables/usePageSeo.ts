import type { MaybeRefOrGetter } from 'vue'

/** Başlık, açıklama ve Open Graph etiketlerini tek yerden tanımlar. */
export function usePageSeo(title: MaybeRefOrGetter<string>, description: MaybeRefOrGetter<string>, image?: MaybeRefOrGetter<string | undefined>) {
  useSeoMeta({
    title: () => toValue(title),
    description: () => toValue(description),
    ogTitle: () => toValue(title),
    ogDescription: () => toValue(description),
    ogImage: () => toValue(image),
    ogType: 'website',
    ogLocale: 'tr_TR',
  })
}
