<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
usePageSeo('Üye Ol', 'Yeni bir deneme hesabı aç.')
useAfterLogin()
</script>

<template>
  <div>
    <h1>Üye ol</h1>
    <RegisterForm />
    <p>Zaten hesabın var mı? <NuxtLink to="/giris"><strong>Giriş yap</strong></NuxtLink></p>
  </div>
</template>
