<script setup lang="ts">
import { blogArticleUrl } from '~/utils/blogArticleUrl'

const description = 'Ruaeva 的个人主页，记录技术笔记、项目实践与灵感。'
useSeoMeta({ title: 'Ruaeva · 个人主页', description, ogTitle: 'Ruaeva · 个人主页', ogDescription: description })
const { data: latest, error } = await useAsyncData('blog:latest', () =>
  queryCollection('articles').order('date', 'DESC').order('path', 'ASC')
    .select('path', 'title', 'description', 'date', 'category').limit(3).all()
)
</script>

<template>
  <div class="field-home">
    <section class="field-hero" aria-labelledby="home-title">
      <div class="field-intro">
        <p class="blog-kicker"><span class="field-dot" aria-hidden="true"></span> RUAEVA.INK / PERSONAL BLOG</p>
        <h1 id="home-title">Ruaeva<span>.</span></h1>
        <p class="field-lead">记录所学，也记录动手做过的事。</p>
        <p class="blog-muted field-subtitle">技术笔记、项目实践与随笔。</p>
        <NuxtLink class="blog-button" to="/article">浏览文章 <span aria-hidden="true">↗</span></NuxtLink>
      </div>
      <figure class="field-cover" aria-hidden="true">
        <div class="cover-top"><span>FIELD NOTES</span><span>FIG. 01</span></div>
        <svg class="cover-graphic" viewBox="0 0 360 280" fill="none" aria-hidden="true">
          <defs>
            <pattern id="field-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" stroke="currentColor" stroke-opacity=".13" />
            </pattern>
          </defs>
          <path d="M0 0h360v280H0z" fill="url(#field-grid)" />
          <circle cx="180" cy="140" r="105" stroke="currentColor" stroke-opacity=".44" />
          <circle cx="180" cy="140" r="72" stroke="currentColor" stroke-opacity=".28" stroke-dasharray="3 5" />
          <ellipse cx="180" cy="140" rx="130" ry="45" transform="rotate(-31 180 140)" stroke="currentColor" stroke-width="1.5" />
          <path d="M180 15v28m0 194v28M54 140h30m192 0h30" stroke="currentColor" stroke-opacity=".58" />
          <circle cx="285" cy="76" r="5" fill="currentColor" />
          <path d="M132 195V86h52c24 0 38 13 38 34 0 18-10 29-26 33l32 42h-26l-30-40h-19v40zm21-59h29c12 0 19-6 19-16 0-11-7-17-19-17h-29z" fill="currentColor" />
        </svg>
        <div class="cover-bottom"><span>CODE · NOTES · PROJECTS</span><span>001</span></div>
      </figure>
    </section>

    <section class="field-latest" aria-labelledby="latest-title">
      <header class="field-section-head">
        <div><p class="blog-kicker">01 / LATEST</p><h2 id="latest-title">最近更新</h2></div>
        <NuxtLink class="blog-plain-link" to="/article">全部文章 <span aria-hidden="true">→</span></NuxtLink>
      </header>
      <p v-if="error" class="blog-empty">暂时无法加载文章，请稍后再试。</p>
      <ul v-else-if="latest?.length" class="field-posts">
        <li v-for="(entry, index) in latest" :key="entry.path">
          <NuxtLink class="field-post" :to="blogArticleUrl(entry.path)">
            <span class="field-post-number" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
            <div>
              <p class="blog-meta">
                <time v-if="entry.date" :datetime="entry.date">{{ entry.date }}</time>
                <span v-if="entry.category">{{ entry.category }}</span>
              </p>
              <h3>{{ entry.title }}</h3>
              <p v-if="entry.description" class="blog-muted">{{ entry.description }}</p>
            </div>
            <span class="field-post-arrow" aria-hidden="true">↗</span>
          </NuxtLink>
        </li>
      </ul>
      <p v-else class="blog-empty">还没有发布文章。</p>
    </section>
  </div>
</template>

<style scoped>
.field-hero { display: grid; grid-template-columns: minmax(0, 1.12fr) minmax(0, .88fr); align-items: center; gap: clamp(2rem, 6vw, 6rem); padding-block: clamp(2.75rem, 7vw, 6rem); }
.field-intro h1 { font-size: clamp(4.1rem, 11vw, 9.6rem); line-height: .93; font-weight: 760; letter-spacing: -.09em; margin: .75rem 0 1.5rem; }
.field-intro h1 span, .field-post-arrow { color: var(--blog-accent); }
.field-lead { font-size: clamp(1.18rem, 2.6vw, 1.7rem); line-height: 1.45; font-weight: 620; text-wrap: balance; }
.field-subtitle { margin-top: .55rem; }
.field-intro .blog-button { margin-top: 1.65rem; }
.field-dot { display: inline-block; width: .5rem; aspect-ratio: 1; border-radius: 50%; background: currentColor; margin-inline-end: .45rem; }
.field-cover { min-width: 0; color: var(--blog-accent); border: 1px solid var(--blog-line); background: var(--blog-panel); padding: .9rem; }
.cover-top, .cover-bottom { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .35rem 1rem; padding: .4rem .35rem; font: .75rem/1.4 var(--blog-mono); letter-spacing: .11em; }
.cover-bottom { color: var(--blog-muted); padding-top: .7rem; }
.cover-graphic { width: 100%; display: block; height: auto; }
.field-latest { padding-block: 1.5rem clamp(3rem, 7vw, 5rem); border-top: 1px solid var(--blog-line); }
.field-section-head { display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: .45rem 1rem; margin-bottom: 1.6rem; }
.field-section-head h2 { font-size: clamp(1.7rem, 4vw, 2.6rem); font-weight: 700; margin-top: .35rem; letter-spacing: -.035em; }
.field-post { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: clamp(.75rem, 4vw, 2.75rem); background: var(--blog-panel); border: 1px solid var(--blog-line); padding: clamp(1rem, 4vw, 2rem); }
.field-posts li + li { margin-top: .6rem; }
.field-post:hover { border-color: var(--blog-accent); }
.field-post h3 { margin: .3rem 0; font-size: clamp(1.3rem, 3vw, 2rem); line-height: 1.2; font-weight: 680; overflow-wrap: anywhere; }
.field-post-number { color: var(--blog-muted); font: .8rem var(--blog-mono); }
.field-post-arrow { font-size: clamp(1.2rem, 3vw, 1.75rem); }
@media (max-width: 700px) {
  .field-hero { grid-template-columns: minmax(0, 1fr); gap: 1.65rem; }
  .field-intro h1 { font-size: clamp(3.65rem, 16vw, 6.25rem); }
  .cover-graphic { max-height: 17rem; }
}
</style>
