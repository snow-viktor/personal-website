# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Personal website of SnowViktor (彬彬). Readers are people interested in the author's writing: school diary entries, book notes, and reflections on everyday life, media, and language. _Audience details inferred from content; not confirmed with the author._

## Product Purpose

A long-running personal archive and public notebook. The author writes regularly (79 articles, 2014–2026) in Traditional Chinese (zh-Hant-TW). Success means the writing stays readable, findable (client-side search), and preserved as a coherent body of work — not traffic growth.

## Positioning

A student's homework-diary-turned-personal-site: the core collection「聯絡簿日記」(contact-book diary) holds the daily entries,「閱讀心得」(reading notes) holds book notes with structured bibliographic headers (`BookInfo`), and standalone essays stay ungrouped. A curated quote archive (`/quotes/`, themed categories) rounds out the body of work and feeds the footer rotation. GitHub-style alert callouts (`> [!NOTE]` … `> [!CAUTION]`) appear throughout. The differentiator is the archive itself — dated, tagged, collection-grouped writing — not tooling.

## Operating Context

- Content is Markdown/MDX in `src/content/articles/` (mostly `YYYY-MM-DD.md`, plus slug-named `.md`/`.mdx`), `src/content/projects/` (3 projects, slug filenames), and `src/content/quotes.yaml` (quote archive, loaded at build; `footer: true` opts a short quote into the footer rotation).
- Readers browse latest → collections → article, use the homepage's Random article action, or search via `/search/` (MiniSearch over a pre-rendered JSON index); quotes surface via the footer rotation and the `/quotes/` index.
- Deployed as a static build to Cloudflare Pages (`https://snow-viktor.pages.dev`).

## Capabilities and Constraints

- Static Astro 7.x build; no backend, no auth, no comments.
- Dark-only theme; Traditional Chinese primary, some English-quoted material, occasional Japanese passages (furigana via `<ruby>`, tagged `lang="ja"`).
- Rich content types beyond plain Markdown: build-time Temml MathML (zero client JS), GitHub-style alert callouts, hand-authored SVG diagrams, structured book-note headers (`BookInfo`), free-verse articles whose line breaks (`／`) and paragraph breaks (`／／`) survive in excerpts, and MIDI playback for the school-anthem project (self-hosted `.mid` file; player JS loaded from jsDelivr on scroll).
- `draft: true` excludes content everywhere: listings, detail routes (never built), and the search index; for quotes, both `/quotes/` and the footer rotation.
- `trailingSlash: 'always'` — internal links end with `/`, except static files in `public/` which resolve without one.
- Open decisions: whether the author wants an audience-facing bio/about page; whether article images need build-time sizing (no article carries an image today).

## Brand Commitments

- Name `SnowViktor` + nickname `彬彬`; mono-spaced nav, serif CJK headings, warm dark palette (burnt-orange accent `#e48a4a`, gold `#d4a060`, muted blue `#7a9ec0`).
- Voice: personal, reflective, student-notebook tone. Do not invent testimonials, credentials, or professional claims.
- Footer cycling quotes (from `src/content/quotes.yaml`, opt-in per quote via `footer: true`); playful details (WALL-E ASCII in `robots.txt`, rickroll on 404) are intentional — preserve them.

## Evidence on Hand

- 79 published articles (`src/content/articles/`, dated 2014–2026: 61 in「聯絡簿日記」, 5 in「閱讀心得」, 13 ungrouped; 13 carry the `free verse` tag), 3 projects (`src/content/projects/`, types math/music/visual), and 85 collected quotes in 10 themed categories (`src/content/quotes.yaml`, 26 flagged into the footer rotation); site copy in `src/pages/` and `src/config.ts`.
- No analytics, no Search Console access, no stated SEO targets.

## Product Principles

1. The archive is the product: every change must keep old entries readable and reachable.
2. Restraint over decoration: the writing carries the page; chrome stays quiet.
3. Honest provenance: dates, tags, and collections are real metadata — never fabricate content about the author.
4. Static-first: prefer build-time solutions over client runtime.

## Accessibility & Inclusion

No author-stated standard. Baseline applied in this repo: keyboard-reachable content with visible focus, skip link, `prefers-reduced-motion` respected for auto-motion, `zh-Hant-TW` document lang with `lang="ja"` on Japanese passages.
