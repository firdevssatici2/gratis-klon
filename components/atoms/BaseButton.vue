<script setup lang="ts">
const {
  variant = 'primary',
  type = 'button',
  block = false,
  disabled = false,
} = defineProps<{
  variant?: 'primary' | 'outline' | 'ghost'
  type?: 'button' | 'submit'
  block?: boolean
  disabled?: boolean
}>()
</script>

<template>
  <button :type="type" :disabled="disabled" class="button" :class="[variant, { block }]">
    <slot />
  </button>
</template>

<style scoped>
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 20px;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s;
}

.primary {
  background: var(--color-primary-dark);
  color: var(--color-surface);
}

.primary:hover {
  background: var(--color-primary);
}

.outline {
  border-color: var(--color-primary);
  background: var(--color-surface);
  color: var(--color-primary);
}

.ghost {
  background: transparent;
  color: inherit;
}

.outline:hover,
.ghost:hover {
  background: var(--color-primary-soft);
  color: var(--color-primary-dark);
}

.block {
  width: 100%;
}

.button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
