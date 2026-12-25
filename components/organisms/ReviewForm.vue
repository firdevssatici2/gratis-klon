<script setup lang="ts">
import type { Product, Review } from '~/types'

const { product, existing = null } = defineProps<{ product: Pick<Product, 'id' | 'name' | 'slug'>, existing?: Review | null }>()
const emit = defineEmits<{ saved: [] }>()

const ui = useUiStore()
const { save } = useReviewActions()
const rating = ref(existing?.rating ?? 0)
const { values, errors, validate } = useFormValidation({ comment: existing?.comment ?? '' }, { comment: [required(), minLength(10), maxLength(1000)] })
const showRatingError = ref(false)
const { pending, failure, submit } = useSubmit()
const id = useId()

async function onSubmit() {
  showRatingError.value = true
  if (!validate() || !rating.value) return
  if (!await submit(() => save(product, rating.value, values.comment.trim()))) return
  ui.showToast('Yorumun yayımlandı.')
  emit('saved')
}
</script>

<template>
  <form class="box stack" novalidate @submit.prevent="onSubmit">
    <strong>{{ existing ? 'Yorumunu düzenle' : 'Yorum yaz' }}</strong>
    <div>
      <RatingInput v-model="rating" />
      <p v-if="showRatingError && !rating" class="form-error">Puan seç.</p>
    </div>
    <div>
      <BaseLabel :for="id" required>Yorumun</BaseLabel>
      <BaseTextarea :id="id" v-model="values.comment" :invalid="Boolean(errors.comment)" />
      <p v-if="errors.comment" class="form-error">{{ errors.comment }}</p>
    </div>
    <p v-if="failure" class="form-error" role="alert">{{ failure }}</p>
    <div><BaseButton type="submit" :disabled="pending">Yayımla</BaseButton></div>
  </form>
</template>
