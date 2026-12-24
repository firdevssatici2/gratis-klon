<script setup lang="ts">
const ui = useUiStore()
const cart = useCartStore()
</script>

<template>
  <OverlayPanel v-model:open="ui.miniCartOpen" :title="`Sepetim (${cart.count})`" placement="right">
    <EmptyState v-if="!cart.lines.length" icon="basket" title="Sepetin boş" description="Beğendiğin ürünleri sepete ekleyebilirsin.">
      <BaseButton @click="ui.miniCartOpen = false">Alışverişe devam et</BaseButton>
    </EmptyState>
    <CartItem
      v-for="line in cart.lines" :key="`${line.productId}:${line.variantId}`"
      :name="line.name" :image="line.image" :to="`/urun/${line.slug}`" :variant-name="line.variantName"
      :total="line.price * line.quantity" :max-quantity="cart.limitOf(line)" :quantity="line.quantity"
      @update:quantity="cart.setQuantity(line, $event)" @remove="cart.remove(line)"
    />
    <template v-if="cart.lines.length" #footer>
      <p class="total"><span>Ara toplam</span><BasePrice :amount="cart.subtotal" /></p>
      <NuxtLink to="/sepet" class="go">Sepete git</NuxtLink>
    </template>
  </OverlayPanel>
</template>

<style scoped>
.total {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 0 0 12px;
}

.go {
  display: block;
  padding: 12px;
  border-radius: var(--radius-sm);
  background: var(--color-primary-dark);
  color: var(--color-surface);
  font-weight: 700;
  text-align: center;
}
</style>
