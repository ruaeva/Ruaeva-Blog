<template>
  <div class="mx-auto max-w-3xl px-4 py-8">
    <NuxtLink to="/article" class="text-sm text-blue-500 hover:underline">
      ← All articles
    </NuxtLink>

    <template v-if="article">
      <h1 class="mt-6 text-3xl font-bold">{{ article.title }}</h1>
      <div class="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-500">
        <span v-if="article.date">{{ article.date }}</span>
        <span v-if="article.category">{{ article.category }}</span>
        <span
          v-for="tag in article.tags || []"
          :key="tag"
          class="rounded bg-gray-100 px-2 py-0.5"
        >
          {{ tag }}
        </span>
      </div>
      <ContentRenderer :value="article" class="mt-8" />
    </template>

    <div v-else class="mt-8">
      <h1 class="text-2xl font-bold">Article not found</h1>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()

const slug = computed(() => {
  const value = route.params.slug
  return Array.isArray(value) ? value.join('/') : value || ''
})

const { data: article } = await useAsyncData(
  () => `article:${route.path}`,
  () => queryCollection('articles').path(`/articles/${slug.value}`).first()
)
</script>
