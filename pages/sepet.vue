<script setup lang="ts">
const cart = useCartStore()
const auth = useAuthStore()
const ui = useUiStore()
useHead({ title: 'Sepetim' })

const missingForFreeShipping = computed(() => Math.max(0, FREE_SHIPPING_LIMIT - cart.subtotal))

function checkout() {
  if (auth.isLoggedIn) return navigateTo('/odeme')
  ui.openLogin('/odeme')
}
</script>

<template>
  <div class="container">
    <BreadcrumbNav :items="[{ label: 'Sepetim' }]" />
    <h1>Sepetim <small v-if="cart.count">({{ cart.count }} ürün)</small></h1>
    <EmptyState v-if="!cart.lines.length" icon="basket" title="Sepetin boş" description="Beğendiğin ürünleri sepete ekleyebilirsin.">
      <BaseLinkButton to="/">Alışverişe başla</BaseLinkButton>
    </EmptyState>
    <div v-else class="grid">
      <CartLines />
      <aside class="box stack">
        <strong>Sipariş özeti</strong>
        <OrderTotals :subtotal="cart.subtotal" :shipping-fee="cart.shippingFee" />
        <p v-if="missingForFreeShipping" class="hint">{{ formatPrice(missingForFreeShipping) }} daha ekle, kargo ücretsiz olsun.</p>
        <BaseButton block @click="checkout">Ödemeye geç</BaseButton>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 24px;
  align-items: start;
  padding-bottom: 40px;
}

.hint {
  margin: 0;
  font-size: 14px;
}

@media (min-width: 1024px) {
  .grid {
    grid-template-columns: minmax(0, 1fr) 360px;
  }
}
</style>
