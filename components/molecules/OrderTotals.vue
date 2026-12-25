<script setup lang="ts">
defineProps<{ subtotal: number, shippingFee: number }>()
</script>

<template>
  <dl class="totals">
    <div><dt>Ara toplam</dt><dd>{{ formatPrice(subtotal) }}</dd></div>
    <div><dt>Kargo</dt><dd>{{ shippingFee ? formatPrice(shippingFee) : 'Ücretsiz' }}</dd></div>
    <div class="grand"><dt>Toplam</dt><dd>{{ formatPrice(subtotal + shippingFee) }}</dd></div>
  </dl>
</template>

<style scoped>
.totals {
  margin: 0;
}

.totals div {
  display: flex;
  justify-content: space-between;
  padding-block: 6px;
}

dd {
  margin: 0;
  font-weight: 600;
}

.grand {
  margin-top: 6px;
  border-top: 1px solid var(--color-border);
  font-size: 18px;
  font-weight: 700;
}
</style>
