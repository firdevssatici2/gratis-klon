<script setup lang="ts">
usePageSeo('İade ve Değişim', 'İade ve değişim koşullarının örnek anlatımı.')

const INTRO = 'Bir mağazadaki iade sürecini gösteren örnek sayfa. Bu projede ürün gönderilmediği için gerçek iade yapılmaz.'
const SECTIONS = [
  { heading: 'İade süresi', text: 'Örnek kurala göre, açılmamış ürünler teslimden sonraki 14 gün içinde iade edilebilir.' },
  { heading: 'İade edilemeyen ürünler', text: 'Ambalajı açılmış kozmetik ve hijyen ürünleri sağlık nedeniyle iade alınmaz.' },
  { heading: 'Sipariş iptali', text: 'Sipariş "Hazırlanıyor" durumundayken Hesabım > Siparişlerim bölümünden iptal edilebilir. Bu özellik projede çalışır.' },
  { heading: 'Ücret iadesi', text: 'Ödeme simülasyon olduğundan iptal edilen siparişte para hareketi olmaz.' },
]
</script>

<template>
  <InfoPage title="İade ve Değişim" :intro="INTRO" :sections="SECTIONS" />
</template>
