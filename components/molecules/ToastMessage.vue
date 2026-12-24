<script setup lang="ts">
const { tone = 'success' } = defineProps<{ message: string, tone?: 'success' | 'error' }>()
const emit = defineEmits<{ close: [] }>()
</script>

<template>
  <div class="toast" :class="tone" :role="tone === 'error' ? 'alert' : 'status'">
    <span>{{ message }}</span>
    <button type="button" aria-label="Bildirimi kapat" @click="emit('close')">
      <BaseIcon name="close" :size="16" />
    </button>
  </div>
</template>

<style scoped>
.toast {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow);
  color: var(--color-surface);
}

.success { background: var(--color-success); }
.error { background: var(--color-danger); }

button {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  cursor: pointer;
}
</style>
