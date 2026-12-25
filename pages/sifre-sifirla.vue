<script setup lang="ts">
definePageMeta({ layout: 'auth' })
usePageSeo('Şifre Sıfırla', 'Şifreni yenilemek için e-posta bağlantısı iste.')

const { resetPassword } = useAuth()
const { values, errors, validate } = useFormValidation({ email: '' }, { email: [required(), validEmail] })
const { pending, failure, submit } = useSubmit()
const sent = ref(false)

async function onSubmit() {
  if (validate()) sent.value = await submit(() => resetPassword(values.email.trim()))
}
</script>

<template>
  <div>
    <h1>Şifre sıfırla</h1>
    <p v-if="sent" role="status">Bu e-posta ile bir hesap varsa sıfırlama bağlantısı gönderildi. Gelen kutunu ve istenmeyen klasörünü kontrol et.</p>
    <form v-else class="stack" novalidate @submit.prevent="onSubmit">
      <FormField v-model="values.email" label="E-posta" type="email" autocomplete="email" required :error="errors.email" />
      <p v-if="failure" class="form-error" role="alert">{{ failure }}</p>
      <BaseButton type="submit" block :disabled="pending">Bağlantı gönder</BaseButton>
    </form>
    <p><NuxtLink to="/giris"><strong>Girişe dön</strong></NuxtLink></p>
  </div>
</template>
