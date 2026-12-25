<script setup lang="ts">
usePageSeo('Kullanım Koşulları', 'Öğrenci projesinin kullanım koşulları.')

const INTRO = 'Siteyi kullanırken bilmen gerekenler. Örnek metindir, hukuki belge değildir.'
const SECTIONS = [
  { heading: 'Eğitim amacı', text: 'Site yalnızca ders projesi olarak hazırlanmıştır. Buradaki siparişler gerçek bir satın alma oluşturmaz.' },
  { heading: 'Bilgi girişi', text: 'Gerçek kişisel bilgi, adres veya kart numarası girilmemelidir.' },
  { heading: 'Ürün bilgileri', text: 'Fiyat, stok, puan ve açıklamalar örnektir; gerçek ürünleri veya güncel fiyatları göstermez.' },
  { heading: 'Yorumlar', text: 'Yorumlar herkese açıktır. Yazarken Yorum Esasları sayfasındaki kurallara uyulmalıdır.' },
]
</script>

<template>
  <InfoPage title="Kullanım Koşulları" :intro="INTRO" :sections="SECTIONS" />
</template>
