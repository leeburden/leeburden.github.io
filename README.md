# Lee's Blog

A personal blog built with Astro, published at <https://leeburden.com>.

## Add a post

Create a markdown file in `src/content/posts/`. The filename is the URL slug: `hello.md` is served at `/posts/hello/`.

```yaml
---
title: Hello
date: 2026-12-08
tags: [notes]
description: Optional short summary
draft: false
---

Write the post here.
```

- `title` — string, required
- `date` — required (`YYYY-MM-DD`)
- `tags` — array of strings, required. Each tag is a single URL segment, as in `/tags/notes/`
- `description` — string, optional. Used for the page meta description and the RSS item
- `draft` — boolean, optional. `draft: true` is left out of production builds

## Run locally

```bash
npm install
npm run dev
```

Astro prints a local URL, usually <http://localhost:4321>. `npm run build` writes the static site to `dist/`.

## Brand guidance

[`.ghost/`](.ghost/) is a [ghost](https://github.com/block/ghost) package for agents working on this repo. It records guidance and the visual values the site already uses. `@design-intelligence/ghost` is a dev dependency pinned at `0.37.1`. The folder is not part of the Astro build, so it does not appear in `dist/`.

```bash
npx ghost gather "<task>"
npx ghost pull <id>
```

`gather` prints the full guidance menu for a task. `pull` delivers the cover (`brand.md`) and the node ids you pass. With no ids, `pull` delivers the cover.

## Deploy

Pushes to `master` run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.
