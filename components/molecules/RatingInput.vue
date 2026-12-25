<script setup lang="ts">
const model = defineModel<number>({ required: true })
const name = useId()
</script>

<template>
  <fieldset class="rating">
    <legend>Puanın</legend>
    <label v-for="star in 5" :key="star" :class="{ on: star <= model }">
      <input v-model="model" type="radio" :name="name" :value="star" class="visually-hidden">
      <span aria-hidden="true">★</span>
      <span class="visually-hidden">{{ star }} yıldız</span>
    </label>
  </fieldset>
</template>

<style scoped>
.rating {
  margin: 0;
  padding: 0;
  border: 0;
}

legend {
  margin-bottom: 4px;
  font-size: 14px;
  font-weight: 600;
}

label {
  position: relative;
  display: inline-block;
  padding-right: 4px;
  color: var(--color-border);
  font-size: 32px;
  line-height: 1;
  cursor: pointer;
}

label.on {
  color: #f5b301;
}

label:focus-within {
  outline: 2px solid var(--color-primary-light);
}
</style>
