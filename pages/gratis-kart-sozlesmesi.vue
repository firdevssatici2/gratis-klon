<script setup lang="ts">
usePageSeo('Gratis Kart Sözleşmesi', 'Projedeki örnek kart programının kuralları.')

const INTRO = 'Projedeki örnek kart programının kuralları. Gerçek Gratis Kart ile ilgisi yoktur.'
const SECTIONS = [
  { heading: 'Kart nasıl açılır?', text: 'Üye olan herkesin hesabında örnek bir kart görünür. Ayrıca başvuru gerekmez.' },
  { heading: 'Puan nasıl kazanılır?', text: 'İptal edilmemiş siparişlerde harcanan her 1 TL için 1 puan yazılır. Kargo ücreti puana katılmaz.' },
  { heading: 'Puan nerede kullanılır?', text: 'Puanlar yalnızca gösterim içindir; projede harcanamaz ve gerçek mağazalarda geçmez.' },
]
</script>

<template>
  <InfoPage title="Gratis Kart Sözleşmesi" :intro="INTRO" :sections="SECTIONS" />
</template>
