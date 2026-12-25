<script setup lang="ts">
import type { PaymentMethod } from '~/types'

const { pending = false } = defineProps<{ pending?: boolean }>()
const emit = defineEmits<{ pay: [method: PaymentMethod] }>()

const method = ref('card')
// Kart alanları yalnızca doğrulama içindir; hiçbir yere gönderilmez ve kaydedilmez.
const { values, errors, validate, reset } = useFormValidation({ holder: '', number: '', expiry: '', cvc: '' }, {
  holder: [required()],
  number: [required(), validTestCard],
  expiry: [required(), validExpiry],
  cvc: [required(), validCvc],
})

function fillTestCard() {
  reset({ holder: 'Deneme Kullanıcısı', number: TEST_CARD, expiry: '12/30', cvc: '123' })
}

function onSubmit() {
  if (method.value === 'cash') emit('pay', 'cash')
  else if (validate()) emit('pay', 'card')
}
</script>

<template>
  <form class="stack" novalidate @submit.prevent="onSubmit">
    <div class="box stack">
      <BaseRadio v-model="method" name="payment" value="card">Kredi veya banka kartı (deneme)</BaseRadio>
      <BaseRadio v-model="method" name="payment" value="cash">Kapıda ödeme</BaseRadio>
    </div>
    <div v-if="method === 'card'" class="box stack">
      <p class="warning"><strong>Gerçek kart bilgisi girme.</strong> Ödeme bir simülasyondur ve yalnızca deneme kartı kabul edilir.</p>
      <div><BaseButton variant="outline" @click="fillTestCard">Deneme kartını doldur</BaseButton></div>
      <FormField v-model="values.holder" label="Kart üzerindeki ad" autocomplete="off" required :error="errors.holder" />
      <FormField v-model="values.number" label="Kart numarası" autocomplete="off" required :error="errors.number" />
      <div class="stack two-columns">
        <FormField v-model="values.expiry" label="Son kullanma (AA/YY)" autocomplete="off" required :error="errors.expiry" />
        <FormField v-model="values.cvc" label="CVC" autocomplete="off" required :error="errors.cvc" />
      </div>
    </div>
    <slot />
    <BaseButton type="submit" block :disabled="pending">{{ pending ? 'Sipariş oluşturuluyor…' : 'Siparişi tamamla' }}</BaseButton>
  </form>
</template>

<style scoped>
.warning {
  margin: 0;
  padding: 12px;
  border-radius: var(--radius-sm);
  background: var(--color-primary-soft);
}
</style>
