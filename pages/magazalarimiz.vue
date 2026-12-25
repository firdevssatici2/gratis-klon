<script setup lang="ts">
usePageSeo('Mağazalarımız', 'Örnek mağaza listesi ve şehre göre arama.')

// Uydurma mağazalar; gerçek adres içermez.
const STORES = [
  { name: 'Örnek Çarşı', city: 'Ankara', address: 'Deneme Caddesi No 1' },
  { name: 'Örnek AVM', city: 'Ankara', address: 'Proje Bulvarı No 20, Kat 1' },
  { name: 'Örnek Meydan', city: 'Bursa', address: 'Taslak Sokak No 8' },
  { name: 'Örnek Sahil', city: 'İstanbul', address: 'Deneme Sahil Yolu No 5' },
  { name: 'Örnek Park', city: 'İstanbul', address: 'Ödev Caddesi No 14' },
  { name: 'Örnek İstasyon', city: 'İstanbul', address: 'Proje Sokak No 3' },
  { name: 'Örnek Kordon', city: 'İzmir', address: 'Taslak Bulvarı No 11' },
]
const city = ref('')
const cityOptions = [{ value: '', label: 'Tüm şehirler' }, ...[...new Set(STORES.map(store => store.city))].map(name => ({ value: name, label: name }))]
const visible = computed(() => STORES.filter(store => !city.value || store.city === city.value))
</script>

<template>
  <InfoPage title="Mağazalarımız" intro="Listedeki mağazalar ve adresler uydurmadır; sayfanın çalışmasını gösterir.">
    <div class="filter">
      <BaseLabel for="store-city">Şehir</BaseLabel>
      <BaseSelect id="store-city" v-model="city" :options="cityOptions" />
    </div>
    <p aria-live="polite">{{ visible.length }} mağaza</p>
    <div class="stack two-columns">
      <article v-for="store in visible" :key="store.name" class="box">
        <strong>{{ store.name }}</strong>
        <p>{{ store.address }}, {{ store.city }}<br>Her gün 10.00 - 22.00</p>
      </article>
    </div>
  </InfoPage>
</template>

<style scoped>
.filter {
  max-width: 280px;
}

article p {
  margin: 4px 0 0;
}
</style>
