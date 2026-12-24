<script setup lang="ts">
const quantity = defineModel<number>('quantity', { required: true })
const { variantName = '', maxQuantity = 10 } = defineProps<{
  name: string
  image: string
  to: string
  /** Satırın toplamı, kuruş cinsinden */
  total: number
  variantName?: string
  maxQuantity?: number
}>()
const emit = defineEmits<{ remove: [] }>()
</script>

<template>
  <article class="item">
    <NuxtLink :to="to"><BaseImage :src="image" :alt="name" /></NuxtLink>
    <div>
      <NuxtLink :to="to" class="name">{{ name }}</NuxtLink>
      <p v-if="variantName" class="variant">Renk: {{ variantName }}</p>
      <div class="row">
        <QuantitySelector v-model="quantity" :max="maxQuantity" />
        <BasePrice :amount="total" />
      </div>
    </div>
    <button type="button" class="remove" :aria-label="`${name} ürününü sepetten çıkar`" @click="emit('remove')">
      <BaseIcon name="close" :size="18" />
    </button>
  </article>
</template>

<style scoped>
.item {
  display: grid;
  grid-template-columns: 88px 1fr auto;
  gap: 12px;
  padding-block: 16px;
  border-bottom: 1px solid var(--color-border);
}

.name {
  font-size: 14px;
  font-weight: 600;
}

.variant {
  margin: 2px 0 0;
  font-size: 13px;
  opacity: 0.8;
}

.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 8px;
}

.remove {
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  cursor: pointer;
}
</style>
