<script setup lang="ts">
import { blogArticleUrl } from '~/utils/blogArticleUrl'

const title = 'Ruaeva · 作品集与技术笔记'
const description = 'Ruaeva 的个人作品集，收录 Web 项目、实用工具和技术笔记。'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const projects = [
  {
    id: 'blog',
    type: '个人网站',
    title: 'Ruaeva Blog',
    summary: '用 Nuxt 搭建的个人网站，包含 Markdown 文章、归档搜索和作品展示。',
    stack: ['Nuxt', 'Vue', 'Markdown'],
    url: 'https://github.com/ruaeva/Ruaeva-Blog',
  },
  {
    id: 'files',
    type: '开发工具',
    title: 'zq-file-kit',
    summary: '面向 uni-app x 的文件工具包，封装上传、下载和文件预览。',
    stack: ['uni-app x', 'UTS'],
    url: 'https://github.com/ruaeva/zq-file-kit',
  },
] as const

const { data: latest, error } = await useAsyncData('blog:latest', () =>
  queryCollection('articles').order('date', 'DESC').order('path', 'ASC')
    .select('path', 'title', 'description', 'date', 'category').limit(3).all()
)
</script>

<template>
  <div class="portfolio">
    <section class="port-hero" aria-labelledby="portfolio-title">
      <div class="port-intro">
        <p class="port-label"><span class="port-indicator" aria-hidden="true"></span> PORTFOLIO / 个人作品集</p>
        <h1 id="portfolio-title">Ruaeva<span>.</span></h1>
        <p class="port-tagline">构建 Web，也做顺手的小工具。</p>
        <p class="port-summary">这里放着我做过的项目，以及边做边写的技术笔记。</p>
        <div class="port-actions">
          <a class="port-button port-filled" href="#work">
            查看作品
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14m-5-5 5 5 5-5" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </a>
          <NuxtLink class="port-button port-outline" to="/article">读技术笔记</NuxtLink>
        </div>
      </div>
      <div class="port-visual" aria-hidden="true">
        <div class="port-visual-label"><span>RUAEVA.INK</span><span>01</span></div>
        <svg viewBox="0 0 300 220" fill="none" focusable="false">
          <g class="scene-offset">
            <rect x="44" y="39" width="156" height="115" rx="42" fill="#e1dcff" />
            <path d="M91 98h62M122 67v62" stroke="#463886" stroke-width="1.7" />
            <circle cx="122" cy="98" r="20" stroke="#463886" stroke-width="1.7" />
          </g>
          <g>
            <rect x="112" y="77" width="144" height="112" rx="35" fill="#bcead4" />
            <path d="M152 154v-41h23c10 0 16 5 16 13 0 7-4 11-10 13l14 15h-10l-12-14h-13v14zm8-21h14c6 0 9-2 9-7 0-4-3-7-9-7h-14z" fill="#143f32" />
            <circle cx="208" cy="151" r="4" fill="#143f32" />
          </g>
          <circle cx="229" cy="48" r="8" fill="#f0caad" />
          <circle cx="62" cy="175" r="6" fill="#d6ceff" />
        </svg>
        <div class="port-visual-label"><span>WEB · TOOLS · NOTES</span><span>R / STUDIO</span></div>
      </div>
    </section>

    <section id="work" class="port-section port-work" aria-labelledby="work-title">
      <header class="port-section-head">
        <div><p class="port-label">01 / SELECTED WORK</p><h2 id="work-title">精选作品</h2></div>
        <a class="port-button port-outline port-small" href="https://github.com/ruaeva">更多 GitHub 项目 <span aria-hidden="true">↗</span></a>
      </header>
      <div class="port-grid">
        <article v-for="project in projects" :key="project.id" class="work-card">
          <div class="work-art" :class="'work-art--' + project.id" aria-hidden="true">
            <svg v-if="project.id === 'blog'" viewBox="0 0 280 120" fill="none" focusable="false">
              <rect x="54" y="17" width="172" height="86" rx="15" fill="currentColor" fill-opacity=".13" />
              <rect x="54.75" y="17.75" width="170.5" height="84.5" rx="14.25" stroke="currentColor" stroke-opacity=".55" stroke-width="1.5" />
              <path d="M55 37h170" stroke="currentColor" stroke-opacity=".55" stroke-width="1.5" />
              <circle cx="69" cy="27" r="2" fill="currentColor" /><circle cx="77" cy="27" r="2" fill="currentColor" />
              <rect x="68" y="49" width="84" height="39" rx="9" fill="currentColor" fill-opacity=".18" />
              <path d="M81 62h47m-47 11h33m53-19h43m-43 13h34m-34 13h40" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
            </svg>
            <svg v-else viewBox="0 0 280 120" fill="none" focusable="false">
              <rect x="62" y="41" width="67" height="62" rx="18" fill="currentColor" fill-opacity=".15" />
              <rect x="104" y="22" width="72" height="70" rx="21" fill="currentColor" fill-opacity=".24" />
              <rect x="151" y="35" width="67" height="62" rx="18" fill="currentColor" fill-opacity=".17" />
              <path d="M140 41v30m-11-11 11 11 11-11m-25 19h28" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span>{{ project.type }}</span>
          </div>
          <div class="work-body">
            <h3><a :href="project.url">{{ project.title }} <span aria-hidden="true">↗</span></a></h3>
            <p>{{ project.summary }}</p>
            <ul class="port-chips" aria-label="技术栈">
              <li v-for="item in project.stack" :key="item">{{ item }}</li>
            </ul>
          </div>
        </article>
      </div>
    </section>

    <section class="port-section port-notes" aria-labelledby="notes-title">
      <header class="port-section-head">
        <div><p class="port-label">02 / WRITING</p><h2 id="notes-title">最近笔记</h2></div>
        <NuxtLink class="port-button port-outline port-small" to="/article">全部文章 <span aria-hidden="true">→</span></NuxtLink>
      </header>
      <p v-if="error" class="port-notice">暂时无法加载文章，请稍后再试。</p>
      <ul v-else-if="latest?.length" class="notes-list">
        <li v-for="entry in latest" :key="entry.path">
          <NuxtLink class="note-row" :to="blogArticleUrl(entry.path)">
            <div>
              <p class="note-meta">
                <time v-if="entry.date" :datetime="entry.date">{{ entry.date }}</time>
                <span v-if="entry.category">{{ entry.category }}</span>
              </p>
              <h3>{{ entry.title }}</h3>
              <p v-if="entry.description" class="note-summary">{{ entry.description }}</p>
            </div>
            <span class="note-arrow" aria-hidden="true">→</span>
          </NuxtLink>
        </li>
      </ul>
      <p v-else class="port-notice">还没有发布文章。</p>
    </section>
  </div>
</template>

<style scoped>
.portfolio {
  --md-primary: #d6ceff;
  --md-on-primary: #2e235d;
  --md-surface-low: #171c1b;
  --md-surface: #202624;
  --md-surface-high: #2a302d;
  --md-on-surface: #eff2ee;
  --md-on-variant: #bdc8c1;
  --md-outline: #7c8b82;
  --md-line: #404c46;
  --md-mint: #bcead4;
  --md-on-mint: #143f32;
  --md-lilac-container: #433b65;
  --md-visual-bg: #232b29;
  --md-motion: cubic-bezier(.2, .75, .2, 1);
  --md-radius: 1.75rem;
  padding-block: clamp(1.15rem, 4vw, 2.4rem) clamp(3rem, 7vw, 6rem);
  color: var(--md-on-surface);
}
.port-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.22fr) minmax(0, .78fr);
  gap: clamp(1.25rem, 4vw, 3.75rem);
  align-items: center;
  background: var(--md-surface-low);
  border: 1px solid var(--md-line);
  border-radius: clamp(1.5rem, 4.5vw, 2.75rem);
  padding: clamp(1.25rem, 5.8vw, 4.15rem);
}
.port-label {
  color: var(--md-primary);
  font: 600 .75rem/1.6 var(--blog-mono);
  letter-spacing: .105em;
  overflow-wrap: anywhere;
}
.port-indicator { display: inline-block; width: .48rem; aspect-ratio: 1; border-radius: 50%; background: var(--md-mint); margin-inline-end: .38rem; }
.port-intro h1 { font-size: clamp(3.6rem, 9vw, 8.5rem); font-weight: 650; letter-spacing: -.085em; line-height: 1.02; margin-block: .45rem 1rem; }
.port-intro h1 span { color: var(--md-primary); }
.port-tagline { font-size: clamp(1.15rem, 2.2vw, 1.6rem); font-weight: 650; line-height: 1.45; text-wrap: balance; }
.port-summary { color: var(--md-on-variant); margin-top: .55rem; line-height: 1.7; }
.port-actions { display: flex; flex-wrap: wrap; gap: .6rem; margin-top: 1.45rem; }
.port-button {
  min-height: 48px;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: .55rem;
  padding: .55rem 1.2rem;
  border: 1px solid transparent;
  border-radius: 999px;
  font-weight: 650;
  line-height: 1.3;
}
.port-filled { background: var(--md-primary); color: var(--md-on-primary); }
.port-filled:hover { background: #e8e2ff; }
.port-outline { color: var(--md-primary); border-color: var(--md-outline); }
.port-outline:hover { background: var(--md-surface-high); }
.port-small { font-size: .9rem; }
.port-visual {
  min-width: 0;
  display: grid;
  grid-template-rows: auto 1fr auto;
  color: var(--md-on-variant);
  background: var(--md-visual-bg);
  border: 1px solid var(--md-line);
  border-radius: var(--md-radius);
  padding: clamp(.8rem, 2.5vw, 1.4rem);
  overflow: hidden;
}
.port-visual svg { width: 100%; height: auto; display: block; }
.port-visual-label { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .25rem .75rem; font: .67rem/1.5 var(--blog-mono); letter-spacing: .08em; }
.port-section { margin-top: clamp(2.8rem, 7vw, 6rem); }
.port-work { scroll-margin-top: 1rem; }
.port-section-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: .7rem 1.25rem; margin-bottom: 1.2rem; }
.port-section-head h2 { font-size: clamp(1.75rem, 4.5vw, 2.8rem); font-weight: 650; line-height: 1.14; letter-spacing: -.04em; margin-top: .2rem; }
.port-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(.8rem, 2vw, 1.35rem); }
.work-card { min-width: 0; display: flex; flex-direction: column; background: var(--md-surface); border: 1px solid var(--md-line); border-radius: var(--md-radius); overflow: hidden; }
.work-art { position: relative; display: grid; place-items: center; height: clamp(8.75rem, 18vw, 13rem); color: var(--md-primary); background: var(--md-lilac-container); padding-inline: 1rem; }
.work-art--files { color: var(--md-mint); background: var(--md-on-mint); }
.work-art svg { width: min(78%, 24rem); height: 100%; display: block; }
.work-art > span { position: absolute; left: 1rem; bottom: .75rem; color: var(--md-on-surface); background: var(--md-surface-low); border-radius: 999px; padding: .2rem .65rem; font-size: .75rem; }
.work-body { display: flex; flex-direction: column; flex: 1; align-items: start; padding: .9rem clamp(1rem, 3vw, 1.5rem) 1.35rem; }
.work-body h3 { font-size: clamp(1.3rem, 3vw, 1.7rem); font-weight: 650; overflow-wrap: anywhere; }
.work-body h3 a { display: inline-flex; align-items: center; gap: .6rem; min-height: 48px; }
.work-body h3 a span { color: var(--md-primary); font-size: .8em; }
.work-body h3 a:hover { color: var(--md-primary); text-decoration: underline; text-underline-offset: .18em; }
.work-body > p, .note-summary { color: var(--md-on-variant); line-height: 1.65; }
.port-chips { display: flex; flex-wrap: wrap; gap: .4rem; padding-top: .9rem; margin-top: auto; }
.port-chips li { border: 1px solid var(--md-line); border-radius: .65rem; padding: .18rem .6rem; font-size: .8rem; color: var(--md-on-variant); }
.notes-list { display: grid; gap: .65rem; }
.note-row { min-width: 0; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .95rem clamp(1rem, 3vw, 1.55rem); background: var(--md-surface); border: 1px solid var(--md-line); border-radius: 1.3rem; min-height: 76px; }
.note-row:hover { background: var(--md-surface-high); }
.note-row h3 { font-size: clamp(1.12rem, 2.5vw, 1.45rem); font-weight: 640; overflow-wrap: anywhere; }
.note-meta { display: flex; flex-wrap: wrap; gap: .2rem .75rem; color: var(--md-on-variant); font-size: .82rem; }
.note-arrow { display: grid; place-items: center; flex: 0 0 2.35rem; aspect-ratio: 1; border-radius: 50%; color: var(--md-on-primary); background: var(--md-primary); }
.port-notice { padding: 1rem; border: 1px solid var(--md-line); border-radius: 1.3rem; color: var(--md-on-variant); }
.portfolio a:focus-visible { outline: 2px solid var(--md-primary); outline-offset: 4px; }
@media (min-width: 701px) and (prefers-reduced-motion: no-preference) {
  .port-intro { animation: port-enter 420ms var(--md-motion) both; }
  .port-visual { animation: port-enter 510ms 55ms var(--md-motion) both; }
  .scene-offset { transform-box: fill-box; transform-origin: center; animation: shape-settle 600ms 75ms var(--md-motion) both; }
  .port-button, .note-row { transition: background-color 160ms ease; }
  .note-arrow { transition: transform 220ms var(--md-motion); }
  .note-row:hover .note-arrow { transform: translateX(3px); }
  @keyframes port-enter { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes shape-settle { from { transform: translate(-9px, 5px) rotate(-7deg); } to { transform: none; } }
}
@media (max-width: 700px) {
  .port-hero, .port-grid { grid-template-columns: minmax(0, 1fr); }
  .port-intro h1 { font-size: clamp(3.3rem, 15vw, 5.5rem); }
  .port-visual svg { max-height: 13rem; }
  .port-section-head { align-items: start; }
}
</style>
