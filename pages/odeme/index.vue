<script setup lang="ts">
import type { Address, PaymentMethod, ShippingMethod } from '~/types'

// Yerleşim, slot'ları doldurmak için şablonda çağrılır.
definePageMeta({ layout: false, middleware: ['auth', 'cart-not-empty'] })
useHead({ title: 'Ödeme' })

const STEPS = ['Adres', 'Kargo', 'Ödeme']
const step = ref(0)
const address = ref<Address | null>(null)
const shipping = ref<string>('standard')
const shippingMethod = computed<ShippingMethod>(() => shipping.value === 'express' ? 'express' : 'standard')

const cart = useCartStore()
const { place, shippingFeeOf } = useOrders()
const { pending, failure, submit } = useSubmit()

async function pay(method: PaymentMethod) {
  let orderId = ''
  const done = await submit(async () => {
    if (!address.value) throw new Error('Önce bir adres seç.')
    orderId = await place(address.value, shippingMethod.value, method)
  })
  if (!done) return
  await navigateTo(`/odeme/onay/${orderId}`, { replace: true })
  cart.clear()
}
</script>

<template>
  <NuxtLayout name="checkout">
    <template #steps><CheckoutSteps :steps="STEPS" :current="step" /></template>
    <template #summary><CheckoutSummary :shipping-fee="shippingFeeOf(shippingMethod)" /></template>

    <h1>{{ ['Teslimat adresi', 'Kargo seçimi', 'Ödeme'][step] }}</h1>

    <div v-if="step === 0" class="stack">
      <AddressBook v-model:selected="address" selectable />
      <BaseButton block :disabled="!address" @click="step = 1">Kargo seçimine geç</BaseButton>
    </div>

    <div v-else-if="step === 1" class="stack">
      <div class="box"><BaseRadio v-model="shipping" name="shipping" value="standard">Standart kargo, 2-4 iş günü ({{ shippingFeeOf('standard') ? formatPrice(shippingFeeOf('standard')) : 'Ücretsiz' }})</BaseRadio></div>
      <div class="box"><BaseRadio v-model="shipping" name="shipping" value="express">Hızlı kargo, ertesi gün ({{ formatPrice(shippingFeeOf('express')) }})</BaseRadio></div>
      <BaseButton block @click="step = 2">Ödemeye geç</BaseButton>
    </div>

    <PaymentForm v-else :pending="pending" @pay="pay">
      <p v-if="failure" class="form-error" role="alert">{{ failure }}</p>
    </PaymentForm>

    <BaseButton v-if="step > 0" variant="ghost" class="back" :disabled="pending" @click="step--"><BaseIcon name="left" :size="16" /> Geri</BaseButton>
  </NuxtLayout>
</template>

<style scoped>
.back {
  margin-top: 16px;
}
</style>
