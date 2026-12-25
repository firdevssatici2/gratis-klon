<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useHead({ title: 'Sipariş Onayı' })

const route = useRoute('odeme-onay-id')
const { orders, loading, failed, refresh } = useOrders()
const order = computed(() => orders.value.find(item => item.id === route.params.id))
</script>

<template>
  <div class="container page">
    <AsyncState :loading="loading" :failed="failed" :empty="!order" empty-title="Sipariş bulunamadı" @retry="refresh()">
      <div v-if="order" class="stack">
        <header>
          <BaseIcon name="check" :size="48" />
          <h1>Siparişin alındı</h1>
          <p>Sipariş numaran: <strong>{{ orderCode(order.id) }}</strong>. Bu bir simülasyondur, ürün gönderilmez.</p>
        </header>
        <OrderDetail :order="order" />
        <BaseLinkButton to="/hesabim/siparisler">Siparişlerime git</BaseLinkButton>
      </div>
      <template #empty><BaseLinkButton to="/hesabim/siparisler">Siparişlerime git</BaseLinkButton></template>
    </AsyncState>
  </div>
</template>

<style scoped>
.page {
  max-width: 800px;
  padding-block: 32px;
}

header {
  color: var(--color-success);
  text-align: center;
}
</style>
