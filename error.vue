<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const isNotFound = computed(() => props.error.statusCode === 404)
const title = computed(() => isNotFound.value ? 'Sayfa bulunamadı' : 'Bir sorun oluştu')

useHead({ title })

function goHome() {
  return clearError({ redirect: '/' })
}
</script>

<template>
  <NuxtLayout name="default">
    <section class="container error">
      <p class="code">{{ error.statusCode }}</p>
      <h1>{{ title }}</h1>
      <p>{{ isNotFound ? 'Aradığın sayfa taşınmış veya silinmiş olabilir.' : 'Lütfen biraz sonra tekrar dene.' }}</p>
      <button type="button" @click="goHome">Ana sayfaya dön</button>
    </section>
  </NuxtLayout>
</template>

<style scoped>
.error {
  padding-block: 64px;
  text-align: center;
}

.code {
  margin: 0;
  color: var(--color-primary);
  font-size: 72px;
  font-weight: 800;
}

button {
  padding: 12px 24px;
  border: 0;
  border-radius: var(--radius-sm);
  background: var(--color-primary-dark);
  color: var(--color-surface);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
</style>
