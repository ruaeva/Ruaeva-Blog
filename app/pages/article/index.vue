<script setup lang="ts">
import { blogArticleUrl } from '~/utils/blogArticleUrl'

useSeoMeta({ title: '文章 · Ruaeva', description: '浏览 Ruaeva 的技术笔记与随笔。' })
const { data: articles, error } = await useAsyncData('blog:archive', () =>
  queryCollection('articles').order('date', 'DESC').order('path', 'ASC')
    .select('path', 'title', 'description', 'date', 'category', 'tags').all()
)
const keyword = ref('')
const category = ref('')
const categories = computed(() => [...new Set(
  (articles.value ?? []).map(entry => entry.category).filter((value): value is string => Boolean(value))
)].sort())
const filtered = computed(() => {
  const query = keyword.value.trim().toLowerCase()
  return (articles.value ?? []).filter(entry =>
    (!category.value || entry.category === category.value)
    && [entry.title, entry.description, entry.category, ...(entry.tags ?? [])]
      .filter(Boolean).join(' ').toLowerCase().includes(query)
  )
})
</script>

<template>
  <section class="blog-page blog-archive" aria-labelledby="archive-title">
    <header class="blog-page-header">
      <p class="blog-kicker">01 / ARCHIVE</p>
      <h1 id="archive-title">文章</h1>
      <p class="blog-muted">按时间整理的技术笔记、实践记录与随笔。</p>
    </header>

    <p v-if="error" class="blog-muted">暂时无法加载文章，请稍后再试。</p>
    <template v-else-if="articles?.length">
      <div class="blog-filters" role="search" aria-label="筛选文章">
        <label>搜索文章<input v-model="keyword" type="search" placeholder="标题、摘要或标签"></label>
        <label v-if="categories.length">分类<select v-model="category">
          <option value="">全部分类</option>
          <option v-for="name in categories" :key="name" :value="name">{{ name }}</option>
        </select></label>
      </div>
      <p class="blog-meta" aria-live="polite">{{ filtered.length }} 篇文章</p>
      <ul v-if="filtered.length" class="blog-entries">
        <li v-for="entry in filtered" :key="entry.path">
          <p class="blog-meta">
            <time v-if="entry.date" :datetime="entry.date">{{ entry.date }}</time>
            <span v-if="entry.category">{{ entry.category }}</span>
          </p>
          <h2><NuxtLink :to="blogArticleUrl(entry.path)">{{ entry.title }}</NuxtLink></h2>
          <p v-if="entry.description" class="blog-muted">{{ entry.description }}</p>
          <ul v-if="entry.tags?.length" class="blog-tags" aria-label="文章标签">
            <li v-for="tag in entry.tags" :key="tag">{{ tag }}</li>
          </ul>
        </li>
      </ul>
      <p v-else class="blog-empty">没有符合条件的文章。</p>
    </template>
    <p v-else class="blog-empty">还没有发布文章。</p>
  </section>
</template>
