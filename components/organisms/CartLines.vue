<script setup lang="ts">
const cart = useCartStore()
</script>

<template>
  <div>
    <CartItem
      v-for="line in cart.lines" :key="lineKey(line)"
      :name="line.name" :image="line.image" :to="`/urun/${line.slug}`" :variant-name="line.variantName"
      :total="line.price * line.quantity" :max-quantity="cart.limitOf(line)" :quantity="line.quantity"
      @update:quantity="cart.setQuantity(line, $event)" @remove="cart.remove(line)"
    />
  </div>
</template>
