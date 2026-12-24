<script setup lang="ts">
import type { SearchSuggestions } from '~/types'

const model = defineModel<string>({ required: true })
const { suggestions = null } = defineProps<{ suggestions?: SearchSuggestions | null }>()
const emit = defineEmits<{ submit: [query: string] }>()

const open = ref(false)
const hasResults = computed(() => suggestions !== null
  && suggestions.products.length + suggestions.categories.length + suggestions.brands.length > 0)

function submit() {
  const query = model.value.trim()
  if (!query) return
  open.value = false
  emit('submit', query)
}

function onFocusOut(event: FocusEvent) {
  const root = event.currentTarget
  const next = event.relatedTarget
  if (root instanceof Node && next instanceof Node && root.contains(next)) return
  open.value = false
}
</script>

<template>
  <form class="search" role="search" @submit.prevent="submit" @focusin="open = true" @focusout="onFocusOut" @keydown.esc="open = false">
    <BaseInput v-model="model" type="search" placeholder="Ürün, kategori veya marka ara" aria-label="Sitede ara" autocomplete="off" class="field" @input="open = true" />
    <button type="submit" class="submit" aria-label="Ara">
      <BaseIcon name="search" />
    </button>

    <div v-if="open && hasResults && suggestions" class="panel" @click="open = false">
      <template v-if="suggestions.categories.length || suggestions.brands.length">
        <p class="title">Kategori ve markalar</p>
        <NuxtLink v-for="item in suggestions.categories" :key="item.id" :to="`/kategori/${item.slug}`" class="row">{{ item.name }}</NuxtLink>
        <NuxtLink v-for="item in suggestions.brands" :key="item.id" :to="`/markalar/${item.slug}`" class="row">{{ item.name }}</NuxtLink>
      </template>
      <template v-if="suggestions.products.length">
        <p class="title">Ürünler</p>
        <NuxtLink v-for="item in suggestions.products" :key="item.id" :to="`/urun/${item.slug}`" class="row">
          <span class="thumb"><BaseImage :src="item.images[0] ?? ''" alt="" /></span>
          {{ item.name }}
        </NuxtLink>
      </template>
    </div>
  </form>
</template>

<style scoped>
.search {
  position: relative;
}

.field {
  height: 48px;
  padding-right: 52px;
  border: 0;
}

.submit {
  position: absolute;
  top: 2px;
  right: 2px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 0;
  background: none;
  color: var(--color-primary);
  cursor: pointer;
}

.panel {
  position: absolute;
  z-index: 30;
  top: calc(100% + 6px);
  right: 0;
  left: 0;
  padding: 8px;
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow);
  color: var(--color-text);
}

.title {
  margin: 8px;
  font-size: 13px;
  font-weight: 700;
  opacity: 0.7;
}

.row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  border-radius: var(--radius-sm);
  font-size: 14px;
}

.row:hover {
  background: var(--color-primary-soft);
}

.thumb {
  flex: none;
  width: 40px;
}
</style>
