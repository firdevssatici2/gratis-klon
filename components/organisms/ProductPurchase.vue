<script setup lang="ts">
import type { Product } from '~/types'

const { product } = defineProps<{ product: Product }>()

// Stokta olan ilk renk seçili gelir.
const variantId = ref((product.variants.find(item => item.stock > 0) ?? product.variants[0])?.id ?? '')
const image = ref(product.variants.find(item => item.id === variantId.value)?.image ?? product.images[0] ?? '')
const quantity = ref(1)

const variant = computed(() => product.variants.find(item => item.id === variantId.value) ?? null)
const stock = computed(() => variant.value?.stock ?? product.stock)
const maxQuantity = computed(() => Math.max(1, Math.min(stock.value, MAX_PER_LINE)))

watch(variant, (value) => {
  if (value) image.value = value.image
  quantity.value = Math.min(quantity.value, maxQuantity.value)
})

// Görsele tıklanınca, o görselin rengi de seçilir.
function selectImage(value: string) {
  image.value = value
  const match = product.variants.find(item => item.image === value && item.stock > 0)
  if (match) variantId.value = match.id
}

const addToCart = useAddToCart()
const { active: isFavorite, toggle: toggleFavorite } = useFavoriteToggle(() => product.id)
</script>

<template>
  <div class="purchase">
    <ProductGallery :selected="image" :images="product.images" :name="product.name" @update:selected="selectImage" />
    <div class="info">
      <slot name="title" />
      <RatingSummary :rating="product.rating" :review-count="product.reviewCount" />
      <ProductPrice :price="product.price" :member-price="product.memberPrice" size="lg" />

      <div v-if="product.variants.length">
        <p class="label">Renk: <strong>{{ variant?.name }}</strong></p>
        <VariantPicker v-model="variantId" :variants="product.variants" />
      </div>

      <p v-if="stock === 0" class="stock">Bu ürün tükendi.</p>
      <p v-else-if="stock <= 5" class="stock">Son {{ stock }} ürün!</p>

      <div class="actions">
        <QuantitySelector v-model="quantity" :max="maxQuantity" />
        <BaseButton class="add" :disabled="stock === 0" @click="addToCart(product, variant, quantity)">Sepete Ekle</BaseButton>
        <BaseButton variant="outline" :aria-pressed="isFavorite" aria-label="Favorilere ekle" @click="toggleFavorite">
          <BaseIcon name="heart" :filled="isFavorite" />
        </BaseButton>
      </div>
      <slot />
    </div>
  </div>
</template>

<style scoped>
.purchase {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 24px;
}

.info {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 16px;
}

.label,
.stock {
  margin: 0;
}

.label {
  margin-bottom: 8px;
}

.stock {
  color: var(--color-danger);
  font-weight: 700;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.add {
  flex: 1;
}

@media (min-width: 768px) {
  .purchase {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 40px;
  }
}
</style>
