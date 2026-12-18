<script setup lang="ts">
useHead({ title: '首页' })
const { data: latest } = await useAsyncData('latest', () =>
  queryCollection('articles').order('date', 'DESC')
    .select('path', 'title', 'description', 'date', 'category', 'tags').limit(3).all()
)
</script>

<template>
  <main>
    <section class="hero">
      <div>
        <p class="label">01　 /　 PERSONAL JOURNAL</p>
        <h1 data-page-item>Ruaeva</h1>
        <p class="intro">记录前端开发、交互动效与生活随笔。</p>
        <NuxtLinkLocale to="/article" class="button">浏览文章　→</NuxtLinkLocale>
      </div>
      <img class="orbit" src="/orbit.svg" width="455" height="455" alt="">
    </section>
    <section>
      <h2>最新文章</h2>
      <ArticleList v-if="latest?.length" :articles="latest" />
      <p v-else>暂无文章</p>
    </section>
  </main>
</template>
