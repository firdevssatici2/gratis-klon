<script setup lang="ts">
import type { Category } from '~/types'

const open = defineModel<boolean>('open', { required: true })
const { categories } = defineProps<{ categories: Category[] }>()

const dialog = useTemplateRef('dialog')
const topCategories = computed(() => categories.filter(category => category.parentId === null))

// Tarayıcının <dialog> öğesi odağı içeride tutar ve Esc ile kapanır.
watch(open, (value) => {
  if (value) dialog.value?.showModal()
  else dialog.value?.close()
})

const route = useRoute()
watch(() => route.fullPath, () => {
  open.value = false
})
</script>

<template>
  <dialog ref="dialog" class="drawer" aria-label="Menü" @close="open = false" @click.self="open = false">
    <div class="content">
      <div class="head">
        <strong>Kategoriler</strong>
        <BaseButton variant="ghost" aria-label="Menüyü kapat" @click="open = false">
          <BaseIcon name="close" />
        </BaseButton>
      </div>
      <NuxtLink v-for="category in topCategories" :key="category.id" :to="`/kategori/${category.slug}`" class="row">
        {{ category.name }}
        <BaseIcon name="right" :size="16" />
      </NuxtLink>
      <NuxtLink to="/giris" class="row">Giriş yap veya üye ol</NuxtLink>
      <NuxtLink to="/kampanyalar" class="row">Kampanyalar</NuxtLink>
      <NuxtLink to="/markalar" class="row">Markalar</NuxtLink>
    </div>
  </dialog>
</template>

<style scoped>
.drawer {
  width: min(340px, 86vw);
  max-width: none;
  height: 100dvh;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  color: var(--color-text);
}

.drawer::backdrop {
  background: rgb(0 0 0 / 50%);
}

.content {
  min-height: 100%;
  padding: 12px 16px;
}

.head,
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.row {
  padding-block: 14px;
  border-top: 1px solid var(--color-border);
  font-weight: 600;
}
</style>
