<script setup lang="ts">
useHead({ title: 'Gratis Kart' })

const auth = useAuthStore()
const { orders, loading, failed, refresh } = useOrders()

/** Örnek kural: iptal edilmeyen siparişlerde harcanan her 1 TL, 1 puan. */
const points = computed(() => Math.floor(orders.value.filter(order => order.status !== 'cancelled').reduce((sum, order) => sum + order.subtotal, 0) / 100))
</script>

<template>
  <div>
    <h1>Gratis Kart</h1>
    <AsyncState :loading="loading" :failed="failed" empty-title="" @retry="refresh()">
      <div class="card">
        <BrandLogo />
        <strong>{{ auth.user?.firstName }} {{ auth.user?.lastName }}</strong>
        <p><span class="points">{{ points.toLocaleString('tr-TR') }}</span> puan</p>
      </div>
      <p>Harcadığın her 1 TL için 1 puan kazanırsın. Kart ve puanlar örnektir; gerçek mağazada geçmez.</p>
    </AsyncState>
  </div>
</template>

<style scoped>
.card {
  display: grid;
  gap: 20px;
  justify-items: start;
  max-width: 380px;
  padding: 24px;
  border-radius: var(--radius-md);
  background: linear-gradient(120deg, var(--color-primary-dark), var(--color-primary-light));
  color: var(--color-surface);
}

.card p {
  margin: 0;
}

.points {
  font-size: 32px;
  font-weight: 800;
}
</style>
