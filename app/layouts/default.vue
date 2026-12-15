<template>
  <div class="">
    <nav
      class=""
      
    >
      <!-- <AppNavbar /> -->
    </nav>

    <slot />
  </div>
</template>

<script setup lang="ts">
const appConfig = useAppConfig();
console.log('appConfig.nav:', appConfig.nav.sticky); 
</script>
