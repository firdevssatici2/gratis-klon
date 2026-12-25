<script setup lang="ts">
import type { IconName } from '~/components/atoms/BaseIcon.vue'

/** Veri çeken bölümlerin ortak yükleme, hata ve boş görünümü. Veri varsa slot gösterilir. */
const { empty = false, emptyIcon = 'search', emptyText = '' } = defineProps<{
  loading: boolean
  failed: boolean
  empty?: boolean
  emptyTitle: string
  emptyText?: string
  emptyIcon?: IconName
}>()
const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <EmptyState v-if="failed" alert title="Bilgiler yüklenemedi" description="Bağlantını kontrol edip tekrar dene.">
    <BaseButton @click="emit('retry')">Tekrar dene</BaseButton>
  </EmptyState>
  <div v-else-if="loading" class="stack" aria-busy="true">
    <BaseSkeleton v-for="index in 3" :key="index" height="96px" />
  </div>
  <EmptyState v-else-if="empty" :icon="emptyIcon" :title="emptyTitle" :description="emptyText"><slot name="empty" /></EmptyState>
  <slot v-else />
</template>
