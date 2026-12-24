<script setup lang="ts">
const ui = useUiStore()
const open = computed({
  get: () => ui.previewProduct !== null,
  set: (value: boolean) => {
    if (!value) ui.previewProduct = null
  },
})
</script>

<template>
  <OverlayPanel v-model:open="open" title="Hızlı önizleme">
    <div v-if="ui.previewProduct" class="preview">
      <ProductPurchase :key="ui.previewProduct.id" :product="ui.previewProduct">
        <template #title><h2>{{ ui.previewProduct.name }}</h2></template>
        <NuxtLink :to="`/urun/${ui.previewProduct.slug}`" class="more">Ürün sayfasına git</NuxtLink>
      </ProductPurchase>
    </div>
  </OverlayPanel>
</template>

<style scoped>
.preview {
  padding-block: 16px;
}

h2 {
  margin: 0;
  font-size: 20px;
}

.more {
  color: var(--color-primary);
  font-weight: 700;
}
</style>
