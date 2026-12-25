<script setup lang="ts">
usePageSeo('Sadakat Programı', 'Örnek sadakat programı ve puan kazanma yolları.')

const INTRO = 'Alışveriş yaptıkça puan toplayan üyeler için örnek program.'
const SECTIONS = [
  { heading: 'Üye ol', text: 'Ücretsiz bir deneme hesabı aç; kartın hesabında hazır olur.' },
  { heading: 'Alışveriş yap', text: 'Verdiğin her deneme siparişinde 1 TL için 1 puan kazan.' },
  { heading: 'Takip et', text: 'Puanını Hesabım > Gratis Kart sayfasında gör.' },
]
</script>

<template>
  <InfoPage title="Sadakat Programı" :intro="INTRO" :sections="SECTIONS">
    <p class="action"><BaseLinkButton to="/hesabim/gratis-kart">Kartımı gör</BaseLinkButton></p>
  </InfoPage>
</template>

<style scoped>
.action {
  display: flex;
  margin-top: 28px;
}
</style>
