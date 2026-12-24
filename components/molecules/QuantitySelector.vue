<script setup lang="ts">
const model = defineModel<number>({ required: true })
const { min = 1, max = 10 } = defineProps<{ min?: number, max?: number }>()
</script>

<template>
  <div class="quantity" role="group" aria-label="Adet">
    <BaseButton variant="ghost" aria-label="Azalt" :disabled="model <= min" @click="model--">−</BaseButton>
    <output>{{ model }}</output>
    <BaseButton variant="ghost" aria-label="Artır" :disabled="model >= max" @click="model++">+</BaseButton>
  </div>
</template>

<style scoped>
.quantity {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
}

output {
  min-width: 28px;
  font-weight: 700;
  text-align: center;
}
</style>
