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
  <div>
    <section class="hero" aria-labelledby="home-title">
        <div class="intro">
          <p class="eyebrow"><span aria-hidden="true"></span> PERSONAL SITE / 个人主页</p>
          <h1 id="home-title">Ruaeva<span>.</span></h1>
          <p class="lead">技术笔记、项目实践，以及值得留下的灵感。</p>
          <NuxtLink class="primary" to="/article">浏览文章 <span aria-hidden="true">→</span></NuxtLink>
        </div>

        <div class="plate" aria-hidden="true">
          <span class="plate-index">PLATE / 01</span>
          <span class="monogram">R<span>.</span></span>
          <span class="plate-caption">FIELD NOTES</span>
        </div>
      </section>
    <section class="latest" aria-labelledby="latest-title">
      <p class="blog-kicker">01 / RECENT NOTES</p>
      <div class="latest-heading">
        <h2 id="latest-title">最近更新</h2>
        <NuxtLink class="blog-text-link" to="/article">全部文章 →</NuxtLink>
      </div>
      <p v-if="error" class="blog-muted">暂时无法加载文章，请稍后再试。</p>
      <ul v-else-if="latest?.length" class="blog-entries">
        <li v-for="entry in latest" :key="entry.path">
          <p class="blog-meta">
            <time v-if="entry.date" :datetime="entry.date">{{ entry.date }}</time>
            <span v-if="entry.category">{{ entry.category }}</span>
          </p>
          <h3><NuxtLink :to="blogArticleUrl(entry.path)">{{ entry.title }}</NuxtLink></h3>
          <p v-if="entry.description" class="blog-muted">{{ entry.description }}</p>
        </li>
      </ul>
      <p v-else class="blog-muted">还没有发布文章。</p>
    </section>
  </div>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, .75fr);
  align-items: center;
  gap: clamp(2rem, 7vw, 7rem);
  padding-block: clamp(3rem, 10vw, 8rem);
}
.eyebrow { margin: 0 0 1rem; color: var(--blog-muted); }
.eyebrow span {
  display: inline-block;
  width: .55rem;
  height: .55rem;
  margin-inline-end: .35rem;
  background: var(--blog-accent);
  border-radius: 50%;
}
h1 {
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(3.5rem, 10vw, 8rem);
  font-weight: 500;
  letter-spacing: -.075em;
  line-height: .95;
}
.lead { margin: 1.5rem 0; color: var(--blog-muted); font-size: clamp(1rem, 2vw, 1.25rem); line-height: 1.8; }
.primary {
  display: inline-flex;
  align-items: center;
  gap: .8rem;
  min-height: 44px;
  padding: .65rem 1rem;
  background: var(--blog-ink);
  color: var(--blog-paper);
}
.plate {
  display: grid;
  grid-template-rows: auto 1fr auto;
  align-items: center;
  min-height: 16rem;
  aspect-ratio: 1.12;
  padding: 1rem 1.25rem;
  border: 1px solid var(--blog-line);
  background-color: #e8ebe0;
  background-image: linear-gradient(#36463a14 1px, transparent 1px), linear-gradient(90deg, #36463a14 1px, transparent 1px);
  background-size: 20px 20px;
}
.plate-caption { justify-self: end; }
.monogram {
  justify-self: center;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(6rem, 14vw, 11rem);
  letter-spacing: -.12em;
  line-height: 1;
}
.monogram span { color: var(--blog-accent); }

.eyebrow, .plate-index, .plate-caption { font: 0.8rem ui-monospace, Consolas, monospace; letter-spacing: .08em; }
h1 span { color: var(--blog-accent); }
.latest { padding-block: 2.25rem clamp(3rem, 7vw, 5rem); border-top: 1px solid var(--blog-line); }
.latest-heading { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: .75rem; margin: .75rem 0 1.5rem; }
.latest-heading h2 { font-size: clamp(1.6rem, 3vw, 2rem); font-weight: 650; }
@media (max-width: 700px) {
  .hero { grid-template-columns: minmax(0, 1fr); }
  .plate { aspect-ratio: auto; min-height: 13rem; }
}
</style>
