<script setup lang="ts">
import type { Category } from '~/types'

const { categories } = defineProps<{ categories: Category[] }>()
const openId = ref<string | null>(null)

const groups = computed(() => categories
  .filter(category => category.parentId === null)
  .map(category => ({ ...category, children: categories.filter(child => child.parentId === category.id) })))

const route = useRoute()
watch(() => route.fullPath, () => {
  openId.value = null
})
</script>

<template>
  <nav class="menu" aria-label="Ürün kategorileri" @mouseleave="openId = null" @keydown.esc="openId = null">
    <ul class="container list">
      <li v-for="group in groups" :key="group.id" @mouseenter="openId = group.id" @focusin="openId = group.id">
        <NuxtLink :to="`/kategori/${group.slug}`" class="top" :class="{ active: openId === group.id }">{{ group.name }}</NuxtLink>
        <div v-if="openId === group.id && group.children.length" class="panel">
          <div class="container links">
            <NuxtLink v-for="child in group.children" :key="child.id" :to="`/kategori/${child.slug}`">{{ child.name }}</NuxtLink>
          </div>
        </div>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.menu {
  position: relative;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface);
}

.list {
  display: flex;
  justify-content: space-between;
  margin-block: 0;
  list-style: none;
}

.top {
  display: block;
  padding: 12px 2px;
  border-bottom: 2px solid transparent;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

/* Dar masaüstünde uzun adlar iki satıra iner; 14 kategori yana taşmaz. */
@media (max-width: 1199px) {
  .list {
    align-items: center;
    gap: 6px;
  }

  .top {
    text-align: center;
    white-space: normal;
  }
}

.top.active {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.panel {
  position: absolute;
  z-index: 20;
  top: 100%;
  right: 0;
  left: 0;
  background: var(--color-surface);
  box-shadow: var(--shadow);
}

.links {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px 24px;
  padding-block: 20px;
}

.links a {
  padding: 8px;
  border-radius: var(--radius-sm);
  font-size: 14px;
}

.links a:hover {
  background: var(--color-primary-soft);
}
</style>
