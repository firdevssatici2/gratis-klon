<script setup lang="ts">
usePageSeo('KVKK Aydınlatma Metni', 'Kişisel verilerin bu projede nasıl işlendiğine dair örnek metin.')

const INTRO = 'Bu metin, bir aydınlatma sayfasının yapısını göstermek için hazırlanmıştır. Hukuki belge değildir.'
const SECTIONS = [
  { heading: 'Hangi veriler işlenir?', text: 'Kayıtta yazılan ad, soyad ve e-posta; siparişte yazılan adres ve telefon. Hepsinin uydurma olması beklenir.' },
  { heading: 'Neden işlenir?', text: 'Yalnızca giriş, sipariş ve yorum özelliklerinin çalıştığını göstermek için.' },
  { heading: 'Kimlerle paylaşılır?', text: 'Veriler, altyapı sağlayıcısı olarak Google Firebase üzerinde tutulur. Başka kimseyle paylaşılmaz.' },
  { heading: 'Haklarını nasıl kullanırsın?', text: 'Adreslerini ve yorumlarını hesabından silebilir, adını Profilim sayfasından değiştirebilirsin.' },
]
</script>

<template>
  <InfoPage title="KVKK Aydınlatma Metni" :intro="INTRO" :sections="SECTIONS" />
</template>
