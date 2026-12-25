<script setup lang="ts">
/** Bilgi sayfalarının ortak görünümü. Ek içerik slot ile gelir. */
defineProps<{
  title: string
  intro?: string
  sections?: { heading: string, text: string }[]
}>()
</script>

<template>
  <div class="container info">
    <BreadcrumbNav :items="[{ label: title }]" />
    <h1>{{ title }}</h1>
    <p v-if="intro" class="intro">{{ intro }}</p>
    <section v-for="section in sections" :key="section.heading">
      <h2>{{ section.heading }}</h2>
      <p>{{ section.text }}</p>
    </section>
    <slot />
  </div>
</template>

<style scoped>
.info {
  padding-bottom: 24px;
}

.intro {
  font-size: 18px;
}

.intro,
section {
  max-width: 760px;
}

h2 {
  margin: 28px 0 8px;
  font-size: 20px;
}
</style>
