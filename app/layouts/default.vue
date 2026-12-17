<template>
  <div class="blog-shell">
    <a class="skip-link" href="#main-content">跳到正文</a>
    <div class="blog-frame">
      <AppNavbar />
      <main id="main-content" tabindex="-1"><slot /></main>
      <AppFooter />
    </div>
  </div>
</template>
