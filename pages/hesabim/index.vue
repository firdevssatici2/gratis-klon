<script setup lang="ts">
useHead({ title: 'Profilim' })

const auth = useAuthStore()
const ui = useUiStore()
const { updateNames, resetPassword } = useAuth()
const { values, errors, validate, reset } = useFormValidation({ firstName: auth.user?.firstName ?? '', lastName: auth.user?.lastName ?? '' }, {
  firstName: [required(), maxLength(40)],
  lastName: [required(), maxLength(40)],
})
// Kayıttan hemen sonra ad, sayfa açıldıktan sonra gelebilir.
watch(() => auth.user, (user) => {
  if (user) reset({ firstName: user.firstName, lastName: user.lastName })
})
const { pending, failure, submit } = useSubmit()

async function onSubmit() {
  if (!validate()) return
  const names = { firstName: values.firstName.trim(), lastName: values.lastName.trim() }
  if (await submit(() => updateNames(names))) ui.showToast('Bilgilerin kaydedildi.')
}

async function onResetPassword() {
  if (await submit(() => resetPassword(auth.user?.email ?? ''))) ui.showToast('Şifre bağlantısı e-postana gönderildi.')
}
</script>

<template>
  <div>
    <h1>Profilim</h1>
    <form class="box stack" novalidate @submit.prevent="onSubmit">
      <p class="email">E-posta: <strong>{{ auth.user?.email }}</strong></p>
      <div class="stack two-columns">
        <FormField v-model="values.firstName" label="Ad" autocomplete="given-name" required :error="errors.firstName" />
        <FormField v-model="values.lastName" label="Soyad" autocomplete="family-name" required :error="errors.lastName" />
      </div>
      <p v-if="failure" class="form-error" role="alert">{{ failure }}</p>
      <div class="actions">
        <BaseButton type="submit" :disabled="pending">Kaydet</BaseButton>
        <BaseButton variant="outline" :disabled="pending" @click="onResetPassword">Şifre yenileme bağlantısı gönder</BaseButton>
      </div>
    </form>
  </div>
</template>

<style scoped>
.email {
  margin: 0;
  overflow-wrap: anywhere;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
