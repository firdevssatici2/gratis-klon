<script setup lang="ts">
usePageSeo('Gizlilik ve Çerez', 'Bu projede hangi bilgilerin nerede saklandığı.')

const INTRO = 'Bu sayfa, öğrenci projesinin gerçekte hangi bilgileri sakladığını anlatır. Örnek metindir, hukuki belge değildir.'
const SECTIONS = [
  { heading: 'Tarayıcında saklananlar', text: 'Sepetin, favorilerin ve oturum bilgin tarayıcının yerel deposunda tutulur. Tarayıcı verilerini temizlediğinde silinir.' },
  { heading: 'Hesabında saklananlar', text: 'Üye olursan adın, e-postan, adreslerin, siparişlerin, sepetin, favorilerin ve yorumların Firebase üzerinde tutulur. Bunları yalnızca sen görebilirsin; yorumların ise herkese açıktır.' },
  { heading: 'Saklanmayanlar', text: 'Kart bilgisi hiçbir yere gönderilmez ve kaydedilmez. Şifreni Firebase Authentication yönetir, proje şifreyi saklamaz.' },
  { heading: 'Çerezler', text: 'Reklam veya izleme çerezi kullanılmaz.' },
]
</script>

<template>
  <InfoPage title="Gizlilik ve Çerez" :intro="INTRO" :sections="SECTIONS" />
</template>
