<script setup lang="ts">
const model = defineModel<string>({ required: true })
const { rows = 4, invalid = false } = defineProps<{ rows?: number, invalid?: boolean }>()
</script>

<template>
  <textarea v-model="model" :rows="rows" :aria-invalid="invalid || undefined" class="textarea" />
</template>

<style scoped>
.textarea {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  color: var(--color-text);
  font: inherit;
  resize: vertical;
}

.textarea[aria-invalid='true'] {
  border-color: var(--color-danger);
}
</style>
