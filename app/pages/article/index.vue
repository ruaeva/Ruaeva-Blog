<script setup lang="ts">
useHead({ title: '文章归档' })
const { data: articles } = await useAsyncData('articles', () =>
  queryCollection('articles').order('date', 'DESC')
    .select('path', 'title', 'description', 'date', 'category', 'tags').all()
)
const groups = computed(() => {
  const years = new Map<string, NonNullable<typeof articles.value>>()
  for (const article of articles.value ?? []) {
    const year = article.date.slice(0, 4)
    if (!years.has(year)) years.set(year, [])
    years.get(year)!.push(article)
  }
  return Array.from(years)
})
</script>

<template>
  <main class="archive">
    <p class="label">02　 /　 ARCHIVE</p>
    <div class="archive-title">
      <h1>文章归档</h1>
      <span>共 {{ articles?.length ?? 0 }} 篇文章</span>
    </div>
    <section v-for="[year, entries] in groups" :key="year">
      <h2>{{ year }}</h2>
      <ArticleList :articles="entries" />
    </section>
  </main>
</template>
