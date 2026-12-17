<script setup lang="ts">
import type { NuxtError } from '#app'
defineProps<{ error: NuxtError }>()
useSeoMeta({ title: '页面暂不可用 · Ruaeva', robots: 'noindex' })
</script>

<template>
  <NuxtLayout name="default">
    <section class="blog-page">
      <header class="blog-page-header">
        <p class="blog-kicker">{{ error.statusCode }}</p>
        <h1>{{ error.statusCode === 404 ? '找不到这个页面' : '暂时无法打开页面' }}</h1>
      </header>
      <button class="blog-text-link" type="button" @click="clearError({ redirect: '/article' })">返回文章列表</button>
    </section>
  </NuxtLayout>
</template>
