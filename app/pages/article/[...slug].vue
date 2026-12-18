<script setup lang="ts">
const route = useRoute()
const value = route.params.slug
const slug = Array.isArray(value) ? value.join('/') : value
const { data: article } = await useAsyncData(`article:${slug}`, () =>
  queryCollection('articles').path(`/articles/${slug}`).first()
)
if (!article.value) throw createError({ statusCode: 404, statusMessage: 'Article not found' })
useSeoMeta({ title: article.value.title, description: article.value.description })

// Markdown 有时会在正文开头重复 frontmatter 中的标题。
const content = computed(() => {
  const page = article.value
  const first = page?.body.value[0]
  if (page && Array.isArray(first) && first[0] === 'h1' && first.length === 3 && first[2] === page.title) {
    return { ...page, body: { ...page.body, value: page.body.value.slice(1) } }
  }
  return page
})
</script>

<template>
  <main class="reading">
    <NuxtLinkLocale class="text-link" to="/article">←　全部文章</NuxtLinkLocale>
    <article v-if="article">
      <header>
        <h1 data-page-item>{{ article.title }}</h1>
        <p data-page-item>{{ [article.date.replaceAll('-', '.'), article.category, article.tags?.join('　')].filter(Boolean).join('　 /　 ') }}</p>
      </header>
      <ContentRenderer v-if="content" :value="content" class="prose" />
    </article>
  </main>
</template>
