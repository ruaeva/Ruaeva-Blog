<script setup lang="ts">
const description = 'Ruaeva 的个人主页，记录技术笔记、项目实践与灵感。'

useHead({ htmlAttrs: { lang: 'zh-CN' } })
useSeoMeta({
  title: 'Ruaeva · 个人主页',
  description,
  ogTitle: 'Ruaeva · 个人主页',
  ogDescription: description,
  ogType: 'website',
})
</script>

<template>
  <main class="home">
    <div class="frame">
      <header class="masthead">
        <NuxtLink class="wordmark" to="/">RUAEVA<span>.</span>INK</NuxtLink>
        <nav aria-label="主页导航">
          <a href="#about">关于</a>
          <a href="https://github.com/ruaeva">GitHub <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section class="hero" aria-labelledby="home-title">
        <div class="intro">
          <p class="eyebrow"><span aria-hidden="true"></span> PERSONAL SITE / 个人主页</p>
          <h1 id="home-title">Ruaeva<span>.</span></h1>
          <p class="lead">技术笔记、项目实践，以及值得留下的灵感。</p>
          <a class="primary" href="https://github.com/ruaeva/Ruaeva-Blog">
            查看网站源码 <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div class="plate" aria-hidden="true">
          <span class="plate-index">PLATE / 01</span>
          <span class="monogram">R<span>.</span></span>
          <span class="plate-caption">FIELD NOTES</span>
        </div>
      </section>

      <section id="about" class="about" aria-labelledby="about-title">
        <p class="section-index">01 / ABOUT</p>
        <div>
          <h2 id="about-title">关于这里</h2>
          <p>这里是 Ruaeva 的个人网站。接下来会在这里整理技术文章与项目记录；网站本身的更新可以在 GitHub 查看。</p>
        </div>
      </section>

      <footer class="footer">
        <span>RUAEVA.INK</span>
        <a href="https://github.com/ruaeva/Ruaeva-Blog">在 GitHub 查看源码 <span aria-hidden="true">↗</span></a>
      </footer>
    </div>
  </main>
</template>

<style scoped>
.home {
  --paper: #f6f2e9;
  --ink: #1d2621;
  --muted: #4d5a50;
  --accent: #a33a2c;
  --line: #cbc7bb;
  min-height: 100vh;
  background: var(--paper);
  color: var(--ink);
  padding-inline: clamp(18px, 5vw, 76px);
}
.frame { max-width: 70rem; margin-inline: auto; }
.masthead, .footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: .5rem 1rem;
  padding-block: .85rem;
}
.masthead { border-bottom: 1px solid var(--line); }
.masthead nav { display: flex; flex-wrap: wrap; gap: .25rem 1rem; }
.masthead a, .footer a { display: inline-flex; align-items: center; gap: .35em; min-height: 44px; }
.wordmark, .eyebrow, .plate-index, .plate-caption, .section-index, .footer {
  font-family: ui-monospace, 'SFMono-Regular', Consolas, monospace;
  font-size: .8rem;
  letter-spacing: .08em;
}
.wordmark { font-weight: 750; }
.wordmark span, h1 span, .section-index { color: var(--accent); }
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, .75fr);
  align-items: center;
  gap: clamp(2rem, 7vw, 7rem);
  padding-block: clamp(3rem, 10vw, 8rem);
}
.eyebrow { margin: 0 0 1rem; color: var(--muted); }
.eyebrow span {
  display: inline-block;
  width: .55rem;
  height: .55rem;
  margin-inline-end: .35rem;
  background: var(--accent);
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
.lead { margin: 1.5rem 0; color: var(--muted); font-size: clamp(1rem, 2vw, 1.25rem); line-height: 1.8; }
.primary {
  display: inline-flex;
  align-items: center;
  gap: .8rem;
  min-height: 44px;
  padding: .65rem 1rem;
  background: var(--ink);
  color: var(--paper);
}
.plate {
  display: grid;
  grid-template-rows: auto 1fr auto;
  align-items: center;
  min-height: 16rem;
  aspect-ratio: 1.12;
  padding: 1rem 1.25rem;
  border: 1px solid var(--line);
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
.monogram span { color: var(--accent); }
.about {
  display: grid;
  grid-template-columns: minmax(7rem, .35fr) minmax(0, 1fr);
  gap: .75rem 2rem;
  padding-block: clamp(1.75rem, 5vw, 3.5rem);
  border-block: 1px solid var(--line);
  scroll-margin-top: 1rem;
}
.about h2 { margin: 0 0 .65rem; font-size: 1.5rem; font-weight: 650; }
.about p:not(.section-index) { max-width: 38em; color: var(--muted); line-height: 1.9; }
.home a:hover { text-decoration: underline; text-underline-offset: .2em; }
.home a:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }
.footer { color: var(--muted); }
@media (max-width: 700px) {
  .hero, .about { grid-template-columns: minmax(0, 1fr); }
  .plate { aspect-ratio: auto; min-height: 13rem; }
}
</style>
