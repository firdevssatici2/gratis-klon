<script setup lang="ts">
const open = defineModel<boolean>('open', { required: true })
const { placement = 'center' } = defineProps<{ title: string, placement?: 'left' | 'right' | 'center' }>()

const dialog = useTemplateRef('dialog')

// Tarayıcının <dialog> öğesi odağı içeride tutar ve Esc ile kapanır.
function sync() {
  if (open.value && !dialog.value?.open) dialog.value?.showModal()
  else if (!open.value) dialog.value?.close()
}
onMounted(sync)
watch(open, sync, { flush: 'post' })
</script>

<template>
  <dialog ref="dialog" class="overlay" :class="placement" :aria-label="title" @close="open = false" @click.self="open = false">
    <div v-if="open" class="content">
      <div class="head">
        <strong>{{ title }}</strong>
        <BaseButton variant="ghost" aria-label="Kapat" @click="open = false">
          <BaseIcon name="close" />
        </BaseButton>
      </div>
      <div class="body"><slot /></div>
      <div v-if="$slots.footer" class="foot"><slot name="footer" /></div>
    </div>
  </dialog>
</template>

<style scoped>
.overlay {
  max-width: none;
  max-height: none;
  padding: 0;
  overflow: hidden;
  border: 0;
  background: var(--color-surface);
  color: var(--color-text);
}

.overlay::backdrop {
  background: rgb(0 0 0 / 50%);
}

.left,
.right {
  width: min(400px, 90vw);
  height: 100dvh;
}

.left { margin: 0 auto 0 0; }
.right { margin: 0 0 0 auto; }

.center {
  width: min(880px, calc(100vw - 32px));
  max-height: calc(100dvh - 32px);
  margin: auto;
  border-radius: var(--radius-md);
}

.content {
  display: flex;
  flex-direction: column;
  height: 100%;
  max-height: inherit;
}

.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 4px 8px 16px;
  border-bottom: 1px solid var(--color-border);
  font-size: 18px;
}

.body {
  flex: 1;
  min-height: 0;
  padding: 0 16px;
  overflow-y: auto;
}

.foot {
  padding: 16px;
  border-top: 1px solid var(--color-border);
}
</style>
