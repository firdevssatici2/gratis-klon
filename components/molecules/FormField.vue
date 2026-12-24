<script setup lang="ts">
const model = defineModel<string>({ required: true })
const { type = 'text', error = '', required = false } = defineProps<{
  label: string
  type?: 'text' | 'email' | 'password' | 'tel'
  error?: string
  required?: boolean
  autocomplete?: string
}>()

const id = useId()
</script>

<template>
  <div>
    <BaseLabel :for="id" :required="required">{{ label }}</BaseLabel>
    <BaseInput :id="id" v-model="model" :type="type" :invalid="Boolean(error)" :autocomplete="autocomplete" :aria-describedby="error ? `${id}-error` : undefined" />
    <p v-if="error" :id="`${id}-error`" class="error">{{ error }}</p>
  </div>
</template>

<style scoped>
.error {
  margin: 4px 0 0;
  color: var(--color-danger);
  font-size: 13px;
}
</style>
