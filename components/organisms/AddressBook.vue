<script setup lang="ts">
import type { Address } from '~/types'

/** `selectable` ödeme adımında adres seçtirir. */
const { selectable = false } = defineProps<{ selectable?: boolean }>()
const selected = defineModel<Address | null>('selected', { default: null })

const ui = useUiStore()
const { addresses, loading, failed, refresh, save, remove } = useAddresses()
const dialogOpen = ref(false)
const editing = ref<Address | null>(null)

const selectedId = computed({
  get: () => selected.value?.id ?? '',
  set: (id: string) => {
    selected.value = addresses.value.find(item => item.id === id) ?? null
  },
})
watch(addresses, (items) => {
  // Düzenlenen veya silinen adresin eski hali seçili kalmasın.
  if (selectable) selected.value = items.find(item => item.id === selected.value?.id) ?? items[0] ?? null
}, { immediate: true })

function edit(address: Address | null) {
  editing.value = address
  dialogOpen.value = true
}

function onSaved(id: string) {
  if (selectable) selectedId.value = id
  ui.showToast('Adres kaydedildi.')
}

async function onRemove(address: Address) {
  if (!confirm(`"${address.title}" adresi silinsin mi?`)) return
  await remove(address.id).then(() => ui.showToast('Adres silindi.'), () => ui.showToast('Adres silinemedi.', 'error'))
}
</script>

<template>
  <div class="stack">
    <AsyncState :loading="loading" :failed="failed" :empty="!addresses.length" empty-icon="user" empty-title="Kayıtlı adresin yok" empty-text="Sipariş vermek için bir adres ekle." @retry="refresh()">
      <ul class="stack two-columns list">
        <li v-for="address in addresses" :key="address.id" class="box">
          <BaseRadio v-if="selectable" v-model="selectedId" name="address" :value="address.id"><strong>{{ address.title }}</strong></BaseRadio>
          <strong v-else>{{ address.title }}</strong>
          <AddressText :address="address" />
          <div class="actions">
            <button type="button" @click="edit(address)">Düzenle</button>
            <button v-if="!selectable" type="button" @click="onRemove(address)">Sil</button>
          </div>
        </li>
      </ul>
    </AsyncState>
    <div v-if="!loading && !failed"><BaseButton variant="outline" @click="edit(null)">Yeni adres ekle</BaseButton></div>
    <AddressDialog v-model:open="dialogOpen" :address="editing" :save="save" @saved="onSaved" />
  </div>
</template>

<style scoped>
.list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.actions {
  display: flex;
  gap: 16px;
}

.actions button {
  padding: 4px 0;
  border: 0;
  background: none;
  color: var(--color-primary);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
</style>
