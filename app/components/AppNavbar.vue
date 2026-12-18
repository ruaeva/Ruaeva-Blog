<script setup lang="ts">
const { nav } = useAppConfig()
const route = useRoute()
const localePath = useLocalePath()
</script>

<template>
  <header class="masthead">
    <NuxtLinkLocale class="brand" to="/">
      <img src="/mark.svg" alt="" width="32" height="32">Ruaeva
    </NuxtLinkLocale>
    <nav aria-label="主导航">
      <NuxtLinkLocale v-for="item in nav.items" :key="item.path" :to="item.path"
        :class="{ current: item.path === '/article' && route.path.startsWith(localePath('/article') + '/') }">
        {{ item.title }}
      </NuxtLinkLocale>
    </nav>
  </header>
</template>
