<script setup lang="ts">
usePageSeo('Kurumsal Satış', 'Şirketler için toplu alışveriş tanıtımı ve deneme teklif formu.')

const INTRO = 'Çalışanlarına veya müşterilerine toplu hediye almak isteyen şirketler için hazırlanmış örnek sayfa.'
const SECTIONS = [
  { heading: 'Nasıl ilerler?', text: 'Şirket bilgisi ve ihtiyaç yazılır, teklif hazırlanır, onaydan sonra teslimat planlanır. Bu projede yalnızca form adımı canlandırılır.' },
]
</script>

<template>
  <InfoPage title="Kurumsal Satış" :intro="INTRO" :sections="SECTIONS">
    <ContactForm with-company />
  </InfoPage>
</template>
