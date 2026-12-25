<script setup lang="ts">
usePageSeo('Yorum Esasları', 'Ürün yorumu yazarken uyulacak kurallar.')

const INTRO = 'Yorumların başkalarına yardımcı olması için kısa kurallar.'
const SECTIONS = [
  { heading: 'Kimler yorum yazabilir?', text: 'Giriş yapan her üye, her ürüne bir yorum yazabilir. Yorumunu sonradan düzenleyebilir veya silebilir.' },
  { heading: 'Nasıl yazılmalı?', text: 'Ürünle ilgili deneyimini en az 10, en fazla 1000 karakterle anlat ve 1 ile 5 arasında puan ver.' },
  { heading: 'Neler yazılmamalı?', text: 'Hakaret, reklam, kişisel bilgi ve ürünle ilgisi olmayan içerik yazılmamalıdır.' },
  { heading: 'Adın nasıl görünür?', text: 'Yorumda adın ve soyadının yalnızca ilk harfi gösterilir.' },
]
</script>

<template>
  <InfoPage title="Yorum Esasları" :intro="INTRO" :sections="SECTIONS" />
</template>
