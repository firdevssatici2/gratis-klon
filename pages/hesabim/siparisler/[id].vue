<script setup lang="ts">
useHead({ title: 'Sipariş Detayı' })

const route = useRoute('hesabim-siparisler-id')
const ui = useUiStore()
const { orders, loading, failed, refresh, cancel } = useOrders()
const { pending, submit } = useSubmit()
const order = computed(() => orders.value.find(item => item.id === route.params.id))

async function onCancel(id: string) {
  if (!confirm('Sipariş iptal edilsin mi?')) return
  const done = await submit(() => cancel(id))
  ui.showToast(done ? 'Sipariş iptal edildi.' : 'Sipariş iptal edilemedi.', done ? 'success' : 'error')
}
</script>

<template>
  <div>
    <NuxtLink to="/hesabim/siparisler">← Siparişlerim</NuxtLink>
    <AsyncState :loading="loading" :failed="failed" :empty="!order" empty-title="Sipariş bulunamadı" @retry="refresh()">
      <template v-if="order">
        <h1>Sipariş {{ orderCode(order.id) }}</h1>
        <p>{{ formatDate(order.createdAt) }} · <OrderStatusBadge :status="order.status" /></p>
        <OrderDetail :order="order" />
        <BaseButton v-if="order.status === 'preparing'" variant="outline" class="cancel" :disabled="pending" @click="onCancel(order.id)">Siparişi iptal et</BaseButton>
      </template>
    </AsyncState>
  </div>
</template>

<style scoped>
.cancel {
  margin-top: 16px;
}
</style>
