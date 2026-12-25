<script setup lang="ts">
import type { OrderStatus } from '~/types'

defineProps<{ status: OrderStatus }>()

const LABELS: Record<OrderStatus, string> = {
  preparing: 'Hazırlanıyor',
  shipped: 'Kargoda',
  delivered: 'Teslim edildi',
  cancelled: 'İptal edildi',
}
</script>

<template>
  <BaseBadge :tone="status === 'cancelled' ? 'soft' : 'primary'">{{ LABELS[status] }}</BaseBadge>
</template>
