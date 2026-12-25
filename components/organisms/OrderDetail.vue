<script setup lang="ts">
import type { Order } from '~/types'

defineProps<{ order: Order }>()
</script>

<template>
  <div class="stack">
    <div class="box">
      <article v-for="item in order.items" :key="`${item.productId}:${item.variantId}`" class="item">
        <NuxtLink :to="`/urun/${item.slug}`"><BaseImage :src="item.image" :alt="item.name" /></NuxtLink>
        <div>
          <NuxtLink :to="`/urun/${item.slug}`"><strong>{{ item.name }}</strong></NuxtLink>
          <p>{{ item.variantName ? `Renk: ${item.variantName} · ` : '' }}{{ item.quantity }} adet</p>
        </div>
        <strong>{{ formatPrice(item.unitPrice * item.quantity) }}</strong>
      </article>
    </div>
    <div class="stack two-columns">
      <div class="box">
        <strong>Teslimat</strong>
        <AddressText :address="order.address" />
        <p>{{ order.shippingMethod === 'express' ? 'Hızlı kargo' : 'Standart kargo' }}</p>
      </div>
      <div class="box">
        <strong>{{ order.paymentMethod === 'card' ? 'Deneme kartıyla ödeme' : 'Kapıda ödeme' }}</strong>
        <OrderTotals :subtotal="order.subtotal" :shipping-fee="order.shippingFee" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.item {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr) auto;
  gap: 12px;
  padding-block: 8px;
  font-size: 14px;
}

p {
  margin: 4px 0 0;
}
</style>
