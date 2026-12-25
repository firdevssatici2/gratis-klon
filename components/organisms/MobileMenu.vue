<script setup lang="ts">
import type { Category } from '~/types'

const open = defineModel<boolean>('open', { required: true })
defineProps<{ categories: Category[] }>()

const auth = useAuthStore()
const route = useRoute()
watch(() => route.fullPath, () => {
  open.value = false
})
</script>

<template>
  <OverlayPanel v-model:open="open" title="Kategoriler" placement="left">
    <nav aria-label="Mobil menü">
      <NuxtLink v-for="category in categories" :key="category.id" :to="`/kategori/${category.slug}`" class="row">
        {{ category.name }}
        <BaseIcon name="right" :size="16" />
      </NuxtLink>
      <NuxtLink :to="auth.isLoggedIn ? '/hesabim' : '/giris'" class="row">{{ auth.isLoggedIn ? 'Hesabım' : 'Giriş yap veya üye ol' }}</NuxtLink>
      <NuxtLink to="/kampanyalar" class="row">Kampanyalar</NuxtLink>
      <NuxtLink to="/markalar" class="row">Markalar</NuxtLink>
    </nav>
  </OverlayPanel>
</template>

<style scoped>
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-block: 14px;
  border-bottom: 1px solid var(--color-border);
  font-weight: 600;
}
</style>
