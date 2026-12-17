<template>
  <div class="mx-auto max-w-3xl px-4 py-8">
    <h1 class="text-3xl font-bold">Articles</h1>

    <ul v-if="articles?.length" class="mt-8 space-y-6">
      <li v-for="article in articles" :key="article.path">
        <NuxtLink
          :to="articlePath(article.path)"
          class="block rounded-lg border border-gray-200 p-5 transition-colors hover:border-blue-500"
        >
          <h2 class="text-xl font-semibold">{{ article.title }}</h2>
          <p v-if="article.description" class="mt-2 text-gray-600">
            {{ article.description }}
          </p>
          <div class="mt-3 flex flex-wrap items-center gap-3 text-sm text-gray-500">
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
        </NuxtLink>
      </li>
    </ul>

    <p v-else class="mt-8 text-gray-500">No articles yet.</p>
  </div>
</template>

<script setup lang="ts">
const { data: articles } = await useAsyncData('articles', () =>
  queryCollection('articles').order('date', 'DESC').all()
)

const articlePath = (path: string) => path.replace(/^\/articles\//, '/article/')
</script>
