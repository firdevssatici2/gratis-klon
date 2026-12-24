<script setup lang="ts">
const { min, max } = defineProps<{ min: string, max: string }>()
const emit = defineEmits<{ apply: [min: string, max: string] }>()

const minDraft = ref(min)
const maxDraft = ref(max)
watch(() => [min, max], () => {
  minDraft.value = min
  maxDraft.value = max
})

const digits = (value: string) => value.replace(/\D/g, '').slice(0, 7)

function apply() {
  const low = digits(minDraft.value)
  const high = digits(maxDraft.value)
  // Ters yazılan aralık düzeltilir: 500 - 100 yerine 100 - 500
  if (low && high && Number(low) > Number(high)) emit('apply', high, low)
  else emit('apply', low, high)
}
</script>

<template>
  <form class="range" @submit.prevent="apply">
    <strong>Fiyat (TL)</strong>
    <div class="fields">
      <BaseInput v-model="minDraft" inputmode="numeric" placeholder="En az" aria-label="En az fiyat" />
      <BaseInput v-model="maxDraft" inputmode="numeric" placeholder="En çok" aria-label="En çok fiyat" />
      <BaseButton type="submit" variant="outline" aria-label="Fiyat aralığını uygula"><BaseIcon name="right" :size="18" /></BaseButton>
    </div>
  </form>
</template>

<style scoped>
.range {
  padding-block: 12px;
  border-bottom: 1px solid var(--color-border);
}

.fields {
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  gap: 8px;
  margin-top: 12px;
}

.fields button {
  padding: 0 10px;
}
</style>
