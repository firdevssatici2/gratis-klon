<script setup lang="ts">
defineProps<{ shippingFee: number }>()
const cart = useCartStore()
</script>

<template>
  <div class="box stack">
    <strong>Sipariş özeti ({{ cart.count }} ürün)</strong>
    <ul>
      <li v-for="line in cart.lines" :key="lineKey(line)">
        <span>{{ line.quantity }} × {{ line.name }}</span>
        <span>{{ formatPrice(line.price * line.quantity) }}</span>
      </li>
    </ul>
    <OrderTotals :subtotal="cart.subtotal" :shipping-fee="shippingFee" />
    <NuxtLink to="/sepet" class="edit">Sepeti düzenle</NuxtLink>
  </div>
</template>

<style scoped>
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

li {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-block: 4px;
  font-size: 14px;
}

li span:last-child {
  flex: none;
}

.edit {
  color: var(--color-primary);
  font-weight: 700;
}
</style>
