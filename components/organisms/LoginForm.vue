<script setup lang="ts">
const emit = defineEmits<{ success: [] }>()

const { login } = useAuth()
const { values, errors, validate } = useFormValidation({ email: '', password: '' }, {
  email: [required(), validEmail],
  password: [required()],
})
const { pending, failure, submit } = useSubmit()

async function onSubmit() {
  if (validate() && await submit(() => login(values.email.trim(), values.password))) emit('success')
}
</script>

<template>
  <form class="stack" novalidate @submit.prevent="onSubmit">
    <FormField v-model="values.email" label="E-posta" type="email" autocomplete="email" required :error="errors.email" />
    <FormField v-model="values.password" label="Şifre" type="password" autocomplete="current-password" required :error="errors.password" />
    <p v-if="failure" class="form-error" role="alert">{{ failure }}</p>
    <BaseButton type="submit" block :disabled="pending">{{ pending ? 'Giriş yapılıyor…' : 'Giriş yap' }}</BaseButton>
    <p class="links">
      <NuxtLink to="/sifre-sifirla">Şifremi unuttum</NuxtLink>
      <NuxtLink to="/kayit">Üye ol</NuxtLink>
    </p>
  </form>
</template>

<style scoped>
.links {
  display: flex;
  justify-content: space-between;
  margin: 0;
  color: var(--color-primary);
  font-weight: 600;
}
</style>
