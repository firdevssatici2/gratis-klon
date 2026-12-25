<script setup lang="ts">
const auth = useAuthStore()
const ui = useUiStore()
const { register } = useAuth()
const { values, errors, validate } = useFormValidation({ firstName: '', lastName: '', email: '', password: '', repeat: '' }, {
  firstName: [required(), maxLength(40)],
  lastName: [required(), maxLength(40)],
  email: [required(), validEmail],
  password: [required(), validPassword],
  repeat: [required(), matches((): string => values.password, 'Şifreler aynı değil.')],
})
const accepted = ref(false)
const showConsentError = ref(false)
const { pending, failure, submit } = useSubmit()

async function onSubmit() {
  showConsentError.value = true
  if (!validate() || !accepted.value) return
  const done = await submit(() => register(values.email.trim(), values.password, { firstName: values.firstName.trim(), lastName: values.lastName.trim() }))
  // Hesap açıldı ama ad yazılamadıysa sayfa çoktan değişmiştir; formdaki hata görünmez.
  if (!done && auth.isLoggedIn) ui.showToast('Hesabın açıldı ama adın kaydedilemedi. Profilim sayfasından ekle.', 'error')
}
</script>

<template>
  <form class="stack" novalidate @submit.prevent="onSubmit">
    <div class="stack two-columns">
      <FormField v-model="values.firstName" label="Ad" autocomplete="given-name" required :error="errors.firstName" />
      <FormField v-model="values.lastName" label="Soyad" autocomplete="family-name" required :error="errors.lastName" />
    </div>
    <FormField v-model="values.email" label="E-posta" type="email" autocomplete="email" required :error="errors.email" />
    <FormField v-model="values.password" label="Şifre" type="password" autocomplete="new-password" required :error="errors.password" />
    <FormField v-model="values.repeat" label="Şifre (tekrar)" type="password" autocomplete="new-password" required :error="errors.repeat" />
    <div>
      <BaseCheckbox v-model="accepted">Bunun bir öğrenci projesi olduğunu ve gerçek bilgi girmemem gerektiğini anladım.</BaseCheckbox>
      <p v-if="showConsentError && !accepted" class="form-error" role="alert">Devam etmek için onaylamalısın.</p>
    </div>
    <p v-if="failure" class="form-error" role="alert">{{ failure }}</p>
    <BaseButton type="submit" block :disabled="pending">{{ pending ? 'Hesap açılıyor…' : 'Üye ol' }}</BaseButton>
  </form>
</template>
