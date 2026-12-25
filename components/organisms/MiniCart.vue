<script setup lang="ts">
const ui = useUiStore()
const cart = useCartStore()
</script>

<template>
  <OverlayPanel v-model:open="ui.miniCartOpen" :title="`Sepetim (${cart.count})`" placement="right">
    <EmptyState v-if="!cart.lines.length" icon="basket" title="Sepetin boş" description="Beğendiğin ürünleri sepete ekleyebilirsin.">
      <BaseButton @click="ui.miniCartOpen = false">Alışverişe devam et</BaseButton>
    </EmptyState>
    <CartLines v-else />
    <template v-if="cart.lines.length" #footer>
      <p class="total"><span>Ara toplam</span><BasePrice :amount="cart.subtotal" /></p>
      <BaseLinkButton to="/sepet">Sepete git</BaseLinkButton>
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
</style>
