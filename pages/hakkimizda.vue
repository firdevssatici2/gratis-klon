<script setup lang="ts">
usePageSeo('Hakkımızda', 'Bu öğrenci projesinin amacı, kapsamı ve kullandığı teknolojiler.')

const INTRO = 'Bu site, Web Programlama dersi için hazırlanmış bir dönem projesidir. gratis.com arayüzünü öğrenme amacıyla yeniden kurar.'
const SECTIONS = [
  { heading: 'Projenin amacı', text: 'Gerçek bir e-ticaret sitesinin sayfalarını, pencerelerini ve alışveriş akışını baştan sona kurarak modern web geliştirmeyi öğrenmek.' },
  { heading: 'Neler yapabilirsin?', text: 'Ürünleri filtreleyebilir, arayabilir, favorilere ve sepete ekleyebilir, deneme siparişi verebilir ve ürünlere yorum yazabilirsin.' },
  { heading: 'Nasıl çalışıyor?', text: 'Arayüz Nuxt 3 ve Vue 3 ile yazıldı. Ürünler yerel bir Express sunucusundan, üyelik ve sipariş bilgileri Firebase üzerinden gelir.' },
  { heading: 'Gratis ile bağı var mı?', text: 'Hayır. Projenin Gratis ile resmi bir bağı yoktur. Marka adı ve görseller yalnızca eğitim amacıyla kullanılır; site yayımlanmaz ve satış yapmaz.' },
]
</script>

<template>
  <InfoPage title="Hakkımızda" :intro="INTRO" :sections="SECTIONS" />
</template>
