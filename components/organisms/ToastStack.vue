<script setup lang="ts">
const ui = useUiStore()
const stack = useTemplateRef('stack')

// Popover katmanı, bildirimleri açık pencerelerin (dialog) üstünde gösterir.
watch(() => ui.toasts.length, (length) => {
  if (stack.value?.matches(':popover-open')) stack.value.hidePopover()
  if (length) stack.value?.showPopover()
}, { flush: 'post' })
</script>

<template>
  <div ref="stack" popover="manual" class="stack">
    <ToastMessage v-for="toast in ui.toasts" :key="toast.id" :message="toast.message" :tone="toast.tone" @close="ui.dismissToast(toast.id)" />
  </div>
</template>

<style scoped>
.stack {
  inset: auto auto 16px 16px;
  width: min(360px, calc(100vw - 32px));
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
}

.stack:popover-open {
  display: grid;
  gap: 8px;
}
</style>
