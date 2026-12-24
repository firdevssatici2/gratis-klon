<script setup lang="ts">
import type { IconName } from '~/components/atoms/BaseIcon.vue'

const { count = 0 } = defineProps<{ to: string, icon: IconName, label: string, count?: number }>()
</script>

<template>
  <NuxtLink :to="to" class="link" :aria-label="count ? `${label} (${count})` : label">
    <BaseIcon :name="icon" />
    <BaseBadge v-if="count" tone="accent" class="count">{{ count }}</BaseBadge>
  </NuxtLink>
</template>

<style scoped>
.link {
  position: relative;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
}

.count {
  position: absolute;
  top: 0;
  right: 0;
}
</style>
