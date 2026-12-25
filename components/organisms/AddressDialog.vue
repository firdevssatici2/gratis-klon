<script setup lang="ts">
import type { Address } from '~/types'
import { CITIES } from '~/utils/cities'

const open = defineModel<boolean>('open', { required: true })
const { address, save } = defineProps<{ address: Address | null, save: (address: Address) => Promise<string> }>()
const emit = defineEmits<{ saved: [id: string] }>()

const EMPTY = { title: '', fullName: '', phone: '', city: '', district: '', line: '' }
const { values, errors, validate, reset } = useFormValidation(EMPTY, {
  title: [required(), maxLength(30)],
  fullName: [required(), maxLength(80)],
  phone: [required(), validPhone],
  city: [required('İl seç.')],
  district: [required(), maxLength(40)],
  line: [required(), minLength(10), maxLength(200)],
})
const { pending, failure, submit } = useSubmit()
const cityOptions = [{ value: '', label: 'Seç' }, ...CITIES.map(city => ({ value: city, label: city }))]
const cityId = useId()

watch(open, (isOpen) => {
  if (!isOpen) return
  failure.value = ''
  const { title, fullName, phone, city, district, line } = address ?? EMPTY
  reset({ title, fullName, phone, city, district, line })
})

async function onSubmit() {
  if (!validate()) return
  let savedId = ''
  const done = await submit(async () => {
    savedId = await save({ id: address?.id ?? '', ...values })
  })
  if (!done) return
  open.value = false
  emit('saved', savedId)
}
</script>

<template>
  <OverlayPanel v-model:open="open" :title="address ? 'Adresi düzenle' : 'Yeni adres'">
    <form class="stack form" novalidate @submit.prevent="onSubmit">
      <p class="hint">Bu bir öğrenci projesidir; uydurma bir adres yaz.</p>
      <div class="stack two-columns">
        <FormField v-model="values.title" label="Adres adı (Ev, İş)" required :error="errors.title" />
        <FormField v-model="values.fullName" label="Ad soyad" required :error="errors.fullName" />
        <FormField v-model="values.phone" label="Telefon" type="tel" required :error="errors.phone" />
        <div>
          <BaseLabel :for="cityId" required>İl</BaseLabel>
          <BaseSelect :id="cityId" v-model="values.city" :options="cityOptions" :aria-invalid="errors.city ? true : undefined" />
          <p v-if="errors.city" class="form-error">{{ errors.city }}</p>
        </div>
      </div>
      <FormField v-model="values.district" label="İlçe" required :error="errors.district" />
      <FormField v-model="values.line" label="Açık adres" required :error="errors.line" />
      <p v-if="failure" class="form-error" role="alert">{{ failure }}</p>
      <BaseButton type="submit" block :disabled="pending">Kaydet</BaseButton>
    </form>
  </OverlayPanel>
</template>

<style scoped>
.form {
  padding-block: 16px;
}

.hint {
  margin: 0;
  font-size: 14px;
}

.form-error {
  font-size: 13px;
}
</style>
