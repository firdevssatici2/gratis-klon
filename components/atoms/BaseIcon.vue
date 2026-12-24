<script lang="ts">
const PATHS = {
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM16 16l5 5',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-4 3.5-6 8-6s8 2 8 6',
  heart: 'M12 20S3 14.5 3 8.7C3 4.5 8.5 2.500 12 7c3.500-4.500 9-2.500 9 1.700C21 14.500 12 20 12 20Z',
  basket: 'M3 10h18l-2 10H5L3 10ZM8 10l3-6M16 10l-3-6',
  megaphone: 'M4 10v4h3l9 5V5L7 10H4ZM19 10v4',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M19 5 5 19',
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  eye: 'M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7S2 12 2 12ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
  check: 'M4 12l5 5L20 6',
  filter: 'M3 6h18M6 12h12M10 18h4',
} as const

export type IconName = keyof typeof PATHS
</script>

<script setup lang="ts">
const { name, size = 24, filled = false } = defineProps<{ name: IconName, size?: number, filled?: boolean }>()
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" :fill="filled ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path :d="PATHS[name]" />
  </svg>
</template>
