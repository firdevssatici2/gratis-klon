<script setup lang="ts">
defineProps<{ steps: string[], current: number }>()
</script>

<template>
  <ol class="steps">
    <li v-for="(step, index) in steps" :key="step" :class="{ done: index < current }" :aria-current="index === current ? 'step' : undefined">
      <span class="number">{{ index + 1 }}</span>
      <span class="name">{{ step }}</span>
    </li>
  </ol>
</template>

<style scoped>
.steps {
  display: flex;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

li {
  display: flex;
  align-items: center;
  gap: 8px;
  opacity: 0.7;
}

li.done,
li[aria-current] {
  opacity: 1;
  font-weight: 700;
}

.number {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border: 2px solid currentcolor;
  border-radius: 50%;
  font-size: 13px;
}

li[aria-current] .number {
  border-color: var(--color-accent);
  background: var(--color-accent);
  color: var(--color-text);
}

@media (max-width: 767px) {
  .steps {
    gap: 8px;
  }

  li:not([aria-current]) .name {
    display: none;
  }
}
</style>
