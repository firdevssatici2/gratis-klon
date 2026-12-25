<script setup lang="ts">
const route = useRoute('yardim-ve-destek-slug')
const topic = HELP_TOPICS.find(item => item.slug === route.params.slug)
if (!topic) throw createError({ statusCode: 404, statusMessage: 'Help topic not found', fatal: true })

usePageSeo(topic.title, topic.summary)
</script>

<template>
  <div v-if="topic" class="container topic">
    <BreadcrumbNav :items="[{ label: 'Yardım ve Destek', to: '/yardim-ve-destek' }, { label: topic.title }]" />
    <h1>{{ topic.title }}</h1>
    <div class="stack">
      <details v-for="item in topic.questions" :key="item.question" class="box">
        <summary>{{ item.question }}</summary>
        <p>{{ item.answer }}</p>
      </details>
    </div>
  </div>
</template>

<style scoped>
.topic {
  max-width: 800px;
}

summary {
  font-weight: 700;
  cursor: pointer;
}
</style>
