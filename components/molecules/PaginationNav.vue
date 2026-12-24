<script setup lang="ts">
const page = defineModel<number>('page', { required: true })
const { totalPages } = defineProps<{ totalPages: number }>()

/** İlk, son ve bulunulan sayfanın komşuları gösterilir; aradaki boşluk 0 ile işaretlenir. */
const pages = computed(() => {
  const visible = Array.from({ length: totalPages }, (_, index) => index + 1)
    .filter(item => item === 1 || item === totalPages || Math.abs(item - page.value) <= 1)
  return visible.flatMap((item, index) => index > 0 && item - visible[index - 1]! > 1 ? [0, item] : [item])
})
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Sayfalar">
    <BaseButton variant="ghost" aria-label="Önceki sayfa" :disabled="page <= 1" @click="page--">
      <BaseIcon name="left" :size="18" />
    </BaseButton>
    <template v-for="(item, index) in pages" :key="index">
      <span v-if="item === 0">…</span>
      <BaseButton v-else :variant="item === page ? 'primary' : 'ghost'" :aria-current="item === page ? 'page' : undefined" :aria-label="`Sayfa ${item}`" @click="page = item">
        {{ item }}
      </BaseButton>
    </template>
    <BaseButton variant="ghost" aria-label="Sonraki sayfa" :disabled="page >= totalPages" @click="page++">
      <BaseIcon name="right" :size="18" />
    </BaseButton>
  </nav>
</template>

<style scoped>
.pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding-block: 24px;
}

.pagination > button {
  min-width: 44px;
  padding: 0 8px;
}
</style>
