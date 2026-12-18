<script setup lang="ts">
import type { ArticlesCollectionItem } from '@nuxt/content'

defineProps<{ articles: Pick<ArticlesCollectionItem, 'path' | 'title' | 'description' | 'date' | 'category' | 'tags'>[] }>()
</script>

<template>
  <ul>
    <li v-for="article in articles" :key="article.path" data-page-item>
      <NuxtLinkLocale class="entry" :to="article.path.replace(/^\/articles\//, '/article/')">
        <time :datetime="article.date">{{ article.date.replaceAll('-', '.') }}</time>
        <div>
          <h3>{{ article.title }}</h3>
          <p v-if="article.description">{{ article.description }}</p>
        </div>
        <span class="meta">{{ [article.category, article.tags?.join('　')].filter(Boolean).join('　/　') }}</span>
        <span aria-hidden="true" class="arrow">↗</span>
      </NuxtLinkLocale>
    </li>
  </ul>
</template>
