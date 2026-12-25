<script setup lang="ts">
import type { Product } from '~/types'

const { product } = defineProps<{ product: Product }>()

const auth = useAuthStore()
const ui = useUiStore()
const { reviews, loading, failed, refresh } = useProductReviews(() => product.id)
const mine = computed(() => reviews.value.find(review => review.userId === auth.user?.uid) ?? null)
const formOpen = ref(false)

function openForm() {
  if (auth.isLoggedIn) formOpen.value = true
  else ui.openLogin()
}

function onSaved() {
  formOpen.value = false
  return refresh()
}
</script>

<template>
  <section class="stack">
    <div class="head">
      <h2>Yorumlar</h2>
      <BaseButton v-if="!formOpen && !loading && !failed" variant="outline" @click="openForm">{{ mine ? 'Yorumumu düzenle' : 'Yorum yaz' }}</BaseButton>
    </div>
    <ReviewForm v-if="formOpen && auth.isLoggedIn" :product="product" :existing="mine" @saved="onSaved" />
    <AsyncState :loading="loading" :failed="failed" :empty="!reviews.length" empty-icon="megaphone" empty-title="Henüz yorum yok" empty-text="İlk yorumu sen yazabilirsin." @retry="refresh()">
      <ReviewItem v-for="review in reviews" :key="review.id" :review="review" />
    </AsyncState>
  </section>
</template>

<style scoped>
.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
</style>
