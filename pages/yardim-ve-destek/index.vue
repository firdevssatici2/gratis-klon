<script setup lang="ts">
usePageSeo('Yardım ve Destek', 'Üyelik, sipariş, kargo ve Gratis Kart hakkında sık sorulan sorular.')

const INTRO = 'Sık sorulan soruları konulara göre topladık.'
</script>

<template>
  <InfoPage title="Yardım ve Destek" :intro="INTRO">
    <div class="stack two-columns">
      <NuxtLink v-for="topic in HELP_TOPICS" :key="topic.slug" :to="`/yardim-ve-destek/${topic.slug}`" class="box">
        <strong>{{ topic.title }}</strong><br>{{ topic.summary }}
      </NuxtLink>
    </div>
    <p>Aradığını bulamadın mı? <NuxtLink to="/iletisim"><strong>İletişim sayfasına git</strong></NuxtLink></p>
  </InfoPage>
</template>
