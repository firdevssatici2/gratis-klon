<script setup lang="ts">
import { NuxtLink } from '#components'
import type { IconName } from '~/components/atoms/BaseIcon.vue'

/** `to` verilmezse bağlantı yerine düğme olur (örneğin mini sepeti açmak için). */
const { to = '', count = 0 } = defineProps<{ icon: IconName, label: string, to?: string, count?: number }>()
</script>

<template>
  <component :is="to ? NuxtLink : 'button'" :to="to || undefined" :type="to ? undefined : 'button'" class="link" :aria-label="count ? `${label} (${count})` : label">
    <BaseIcon :name="icon" />
    <BaseBadge v-if="count" tone="accent" class="count">{{ count }}</BaseBadge>
  </component>
</template>

<style scoped>
.link {
  position: relative;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  cursor: pointer;
}

.count {
  position: absolute;
  top: 0;
  right: 0;
}
</style>
