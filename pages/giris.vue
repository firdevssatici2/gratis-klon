<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
usePageSeo('Giriş Yap', 'Hesabına giriş yap; sepetine, favorilerine ve siparişlerine ulaş.')
useAfterLogin()
</script>

<template>
  <div>
    <h1>Giriş yap</h1>
    <LoginForm />
  </div>
</template>
