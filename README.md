# Ruaeva's Blog

由 Nuxt 4 和 Nuxt Content 驱动的个人博客。

## 本地开发

使用 Node.js 22（与 GitHub Pages 工作流一致）：

```sh
corepack enable
yarn install
yarn dev
```

打开 http://localhost:3000。首页显示最新文章，文章归档在 `/article`，关于页在 `/about`。

## 发布文章

在 `content/articles/` 下新增 Markdown 文件。文件名建议使用小写短横线，例如 `my-next-post.md`，对应地址是 `/article/my-next-post`。发布后不要随意改文件名，否则旧链接会失效。

```markdown
---
title: 下一篇文章
description: 一句简短摘要
date: '2026-12-17'
category: 随笔
tags:
  - Nuxt
---

正文从这里开始。
```

日期统一使用引号包住的 `YYYY-MM-DD`，以便按新旧排序。摘要、分类和标签可以省略。

## 构建与部署

```sh
yarn build
yarn preview
```

`main` 的推送会触发仓库现有的 GitHub Pages 工作流。该工作流使用 `npx nuxt build --preset github_pages` 构建静态站点。

## 设计系统与项目技能

页面设计规范见 [Field Notes](design-system/ruaeva/MASTER.md)。本仓库在 `.agents/skills/ui-ux-pro-max/` 内固定了一份 [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) 的项目级技能，不是网站依赖。工具的使用方法和上游版本记录见该目录。
