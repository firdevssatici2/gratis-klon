<script setup lang="ts">
usePageSeo('İletişim', 'Projeyle ilgili iletişim sayfası ve deneme formu.')

const INTRO = 'Sorularının çoğunun yanıtı Yardım ve Destek sayfasında. Bulamadıysan aşağıdaki deneme formunu kullanabilirsin.'
</script>

<template>
  <InfoPage title="İletişim" :intro="INTRO">
    <NuxtLink to="/yardim-ve-destek"><strong>Yardım ve Destek sayfasına git</strong></NuxtLink>
    <ContactForm />
  </InfoPage>
</template>
