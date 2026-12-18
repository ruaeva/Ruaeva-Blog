<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
useHead({ htmlAttrs: { lang: 'zh-CN' }, titleTemplate: title => title ? `${title} · Ruaeva` : 'Ruaeva' })
</script>
