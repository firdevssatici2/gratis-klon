<script setup lang="ts">
import type { Address } from '~/types'

defineProps<{ address: Address }>()
</script>

<template>
  <address class="address">
    {{ address.fullName }}<br>
    {{ address.line }}<br>
    {{ address.district }} / {{ address.city }}<br>
    {{ address.phone }}
  </address>
</template>

<style scoped>
.address {
  margin-block: 8px;
  font-size: 14px;
  font-style: normal;
  overflow-wrap: anywhere;
}
</style>
