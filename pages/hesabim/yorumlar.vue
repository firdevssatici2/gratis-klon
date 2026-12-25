<script setup lang="ts">
import type { Review } from '~/types'

useHead({ title: 'Yorumlarım' })

const ui = useUiStore()
const { items: reviews, loading, failed, refresh } = useUserDocs<Review>('reviews')
const { remove } = useReviewActions()

async function onRemove(review: Review) {
  if (!confirm('Yorumun silinsin mi?')) return
  try {
    await remove(review.id)
    ui.showToast('Yorum silindi.')
    await refresh()
  }
  catch {
    ui.showToast('Yorum silinemedi.', 'error')
  }
}
</script>

<template>
  <div>
    <h1>Yorumlarım</h1>
    <AsyncState :loading="loading" :failed="failed" :empty="!reviews.length" empty-icon="megaphone" empty-title="Henüz yorumun yok" empty-text="Ürün sayfalarından yorum yazabilirsin." @retry="refresh()">
      <div class="stack">
        <ReviewItem v-for="review in reviews" :key="review.id" :review="review">
          <NuxtLink :to="`/urun/${review.productSlug}`"><strong>{{ review.productName }}</strong></NuxtLink>
          <template #actions><BaseButton variant="ghost" @click="onRemove(review)">Sil</BaseButton></template>
        </ReviewItem>
      </div>
    </AsyncState>
  </div>
</template>
