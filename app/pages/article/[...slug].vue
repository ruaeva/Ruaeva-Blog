<script setup lang="ts">
import { blogContentPath } from '~/utils/blogArticleUrl'

definePageMeta({ key: route => route.path })
const route = useRoute()
const path = blogContentPath(route.params.slug ?? '')
const { data, error } = await useAsyncData('blog:entry:' + path, async () => ({
  entry: await queryCollection('articles').path(path).first(),
}))
if (error.value) throw createError({ statusCode: 500, statusMessage: 'Could not load article', fatal: true })
if (!data.value?.entry) throw createError({ statusCode: 404, statusMessage: 'Article not found', fatal: true })
const article = computed(() => data.value?.entry)
useSeoMeta({
  title: () => (article.value?.title ?? '文章') + ' · Ruaeva',
  description: () => article.value?.description ?? '',
  ogType: 'article',
})
</script>

<template>
  <section class="blog-page blog-reading">
    <NuxtLink to="/article" class="blog-plain-link">← 返回文章</NuxtLink>
    <article v-if="article">
      <header class="blog-page-header">
        <p class="blog-meta">
          <time v-if="article.date" :datetime="article.date">{{ article.date }}</time>
          <span v-if="article.category">{{ article.category }}</span>
        </p>
        <h1>{{ article.title }}</h1>
        <p v-if="article.description" class="blog-muted">{{ article.description }}</p>
        <ul v-if="article.tags?.length" class="blog-tags" aria-label="文章标签">
          <li v-for="tag in article.tags" :key="tag">{{ tag }}</li>
        </ul>
      </header>
      <ContentRenderer :value="article" class="blog-prose" />
    </article>
  </section>
</template>
