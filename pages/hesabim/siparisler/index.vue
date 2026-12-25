<script setup lang="ts">
useHead({ title: 'Siparişlerim' })
const { orders, loading, failed, refresh } = useOrders()
</script>

<template>
  <div>
    <h1>Siparişlerim</h1>
    <AsyncState :loading="loading" :failed="failed" :empty="!orders.length" empty-icon="basket" empty-title="Henüz siparişin yok" @retry="refresh()">
      <div class="stack">
        <NuxtLink v-for="order in orders" :key="order.id" :to="`/hesabim/siparisler/${order.id}`" class="box order">
          <span><strong>{{ orderCode(order.id) }}</strong><br>{{ formatDate(order.createdAt) }}</span>
          <OrderStatusBadge :status="order.status" />
          <strong>{{ formatPrice(order.total) }}</strong>
          <BaseIcon name="right" :size="18" />
        </NuxtLink>
      </div>
      <template #empty><BaseLinkButton to="/">Alışverişe başla</BaseLinkButton></template>
    </AsyncState>
  </div>
</template>

<style scoped>
.order {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 20px;
}

.order > :first-child {
  flex: 1;
}

.order:hover {
  border-color: var(--color-primary);
}
</style>
