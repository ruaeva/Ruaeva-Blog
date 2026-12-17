<script setup lang="ts">
useSeoMeta({ title: '关于 · Ruaeva', description: '关于 Ruaeva 的个人博客。' })
</script>

<template>
  <section class="blog-page blog-about">
    <header class="blog-page-header">
      <p class="blog-kicker">02 / ABOUT</p>
      <h1>关于这里</h1>
      <p class="blog-muted">一份持续更新的个人笔记。</p>
    </header>
    <div class="blog-prose about-panel">
      <p>这里用来记录技术笔记、项目实践和随笔。文章归档按日期排列，也可以按关键词或分类查找。</p>
      <p><NuxtLink to="/article">浏览文章</NuxtLink> · <a href="https://github.com/ruaeva">GitHub 主页</a> · <a href="https://github.com/ruaeva/Ruaeva-Blog">网站源码</a></p>
    </div>
  </section>
</template>
