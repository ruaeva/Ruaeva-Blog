<script setup lang="ts">
useHead({ title: '关于' })
</script>

<template>
  <main class="hero about">
    <div>
      <p class="label">03　 /　 ABOUT</p>
      <h1 data-page-item>你好，我是<span>Ruaeva.</span></h1>
      <p class="intro">这里是我的个人博客。</p>
      <p>用 Nuxt 和 Vue 搭建，写下开发中的发现与日常。</p>
      <NuxtLinkLocale class="text-link" to="/article">阅读我的文章　→</NuxtLinkLocale>
    </div>
    <img class="orbit" src="/orbit-about.svg" width="430" height="430" alt="">
  </main>
</template>
