<script setup lang="ts">
const { required = false } = defineProps<{ for: string, required?: boolean }>()
</script>

<template>
  <label :for="$props.for" class="label">
    <slot /><span v-if="required" aria-hidden="true"> *</span>
  </label>
</template>

<style scoped>
.label {
  display: block;
  margin-bottom: 6px;
  font-size: 14px;
  font-weight: 600;
}
</style>
