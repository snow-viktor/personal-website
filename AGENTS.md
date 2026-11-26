# personal-website

Astro 7.x static site (`format: 'directory'`, no adapter) on Cloudflare Pages (snow-viktor.pages.dev). Node is pinned to 26.13.1 in `.node-version` — use it. Scripts are `dev` / `build` / `preview` / `astro` only; no lint, typecheck, test, or CI, and no `opencode.json`. `astro check` is not configured (would need `@astrojs/check` + `typescript`).

## Before coding

- Skills are gitignored in `.agents/skills/`; restore with `npx skills experimental_install` from `skills-lock.json`. Load the matching skill first:
  - New page/section, redesign → `design-taste-frontend`; visual direction → `frontend-design`
  - Polish, motion, micro-interactions → `emil-design-eng`
  - Critique / audit / improve existing UI → `impeccable`
  - Accessibility review → `web-design-guidelines`; SEO / meta / Core Web Vitals → `seo-audit`
- UI work: read `PRODUCT.md` (archive-first truth — never invent bio, credentials, or testimonials) and `DESIGN.md` (tokens + named rules). When a token, size, or component snippet changes, sync `.impeccable/design.json` in the same change or the panel renders stale values.

## Commands & verification

- `npm run dev` — dev server with HMR.
- `npm run build` — static build to `dist/`. The only correctness gate: MDX custom-tag errors and content-schema mistakes surface here, not in dev.
- `npm run preview` — serve `dist/` (build first).
- After UI edits, `& ".agents\skills\impeccable\scripts\impeccable.cmd" detect --json src public` must return `[]`.

## Commits

Subject: imperative, capitalized, no period, ≤ 72 chars, primary change only — `Add` / `Fix` / `Replace` / `Refactor` / `Remove`, never `update` or `misc fixes`; no version bump in the subject. Blank line, then one `- ` bullet per change group (≤ 72 chars, imperative). Version bumps go in the body; `package.json` `version` is the only place (no changelog).

## Config & content

- `src/config.ts` owns `SITE`, `NAV_LINKS`, `SOCIAL_LINKS`, `MATH`. `FONTS` only mirrors `--font-*` in `global.css` (nothing imports it — CSS is authoritative; keep in sync). `astro.config.mjs` holds Astro-only settings.
- `src/content.config.ts` is the schema source: articles (title, date, tags[], `collection?`, draft), projects (adds `type`, `links[]`; no collection), quotes (`categories[]` → `name` + `quotes[]` with text, `source?`, `lang?` zh|en, `footer?`, draft). Quotes load from `src/content/quotes.yaml` via `file()`; category and quote order are authoring order, no ids.
- `footer: true` opts a quote into the footer rotation (falls back to all quotes if none flagged). `/quotes/` renders categories inline from `getQuoteCategories()` — no category nav; groups keep anchor ids for deep links.
- Article filenames (mostly `YYYY-MM-DD.md`, some slug-named `.md`/`.mdx`) minus extension are routes; project files are slug-named.

## Pages & data flow

- `/articles/` groups by `collection` with a sticky scroll-spy nav (text links, never pills; ungrouped first, nav order = section order). `/projects/` is one flat grid.
- Both detail routes call `getPublished*()` in `getStaticPaths` and pass prev/next as props; draft entries never get a route.
- `/search/` is client-only: lazy-imports MiniSearch and fetches the prerendered `/api/search-index.json`.
- `/rss.xml` is prerendered via `@astrojs/rss` from `getPublishedArticles()` + `truncate()` — keep excerpts there, don't grow a second pipeline.
- `src/lib/content.ts` is the only content entrypoint (`getPublishedArticles/Projects`, `getQuoteCategories`, `groupByCollection`). Exception: `src/pages/api/search-index.json.ts` calls `getCollection` directly; draft filtering lives in `buildSearchIndex` (`src/lib/search.ts`).
- `src/lib/utils.ts` + `cjk.ts`: `isCjkChar()` is the only CJK detector; reuse `truncate()`, `stripMarkdown()` / `stripForReading()`, `computeReadingTime()`, `formatDate()` (zh-TW display, ISO in `datetime`). Don't strip markdown with ad-hoc regexes.
- `src/lib/search-client.ts` is browser-only (may import `cjk.ts` only). Never import server-only modules from client `<script>` blocks; `search.astro`'s `import type { SearchDoc }` is erased and fine.

## Markdown, fonts & assets

- Alerts (`alerts.ts`) and math (`mathml.ts`) are mdast plugins registered through satteri `mdastPlugins` in `astro.config.mjs`. Styles for build-transformed alerts (`.markdown-alert*`) and JS-injected nodes (`.search-result*`) must live unscoped in `global.css`.
- Fonts come from Fontsource packages (variable where available) — never hand-write `@font-face`. Imports stay page-scoped: `BaseLayout` = noto-sans/serif + TC variables + cascadia-mono 400/700; `ArticleLayout` = `@fontsource/iansui` (free verse bodies only); any page with `<div lang="ja">` must import `@fontsource-variable/noto-sans-jp` (currently only the HSNU anthem MDX).
- Math is Temml → MathML at build time (zero client JS). Fonts in `public/fonts/`, `@font-face` in `global.css`; vendored `temml-latin-modern.css` has no font URLs and is `@import`ed there. Updating Temml = re-copy its dist CSS and bump the header version (currently 0.14.0).
- Font stack order is deliberate: Latin Noto entries precede CJK TC/JP entries (CJK slices contain Latin glyphs too). Keep `global.css`, `FONTS` in `config.ts`, and `DESIGN.md` in sync.
- Diagrams are hand-authored SVGs in `src/assets/`, imported directly in MDX inside `<figure class="diagram">` (vertical flow, dependency repeated as prose); `role="img"` + `<title>` live in the SVG itself, no wrapper or `mdx.ts` registration. Photos use `<Image />`.
- `src/components/mdx.ts` exports `{ BookInfo, MidiPlayer }`; MDX detail pages must render `<Content components={components} />` or custom tags throw. `BaseLayout.astro` owns lang (`zh-Hant-TW`), dark chrome, and head tags.
- `public/og.png` (1200×630) and `public/logo-512.png` (JSON-LD favicon) come from `node scripts/generate-og.mjs` — needs network for font subsetting; regenerate and commit after design changes.

## Card family

- `ArticleCard.astro`, `ProjectCard.astro`, and search results (`search.astro` innerHTML + `.search-result*` in `global.css`) share one anatomy: meta top → title → `#` tags → full-width 1px rule → two-line summary. Change all three together; search-result CSS must stay unscoped in `global.css`.
- `ProjectCard` reserves two summary rows (`min-height: calc(3.3rem + 1px)`) with a flex head so equal-height rows keep separators aligned even for a one-line summary like WALL-E.
- Homepage Browse/Random is a card-like surface with a full-height vertical hairline and a static bottom `mask-image` fade (ambient surface, not animated) — don't add a top rule or "fix" the fade.

## Conventions & gotchas

- Path alias `@/*` → `src/*`. Dark theme only via CSS vars in `global.css`.
- `draft: true` excludes listings, detail routes, and the search index.
- Design system mirrors `DESIGN.md`, enforced by `detect`: no gradient text, no one-sided accent bars (use a full 1px tinted border), no resting shadows; orange = links/actions, gold = date metadata, green = collection, blue = book-note context.
- `trailingSlash: 'always'` — internal links end with `/` (`/articles/slug/`). Anchored groups need `scroll-margin-top` clearing both sticky bars (header + collection nav).
- Astro prefetch is on for all internal links (hover) plus `experimental.clientPrerender`; nav links carry `data-astro-prefetch`. Don't strip these in `astro.config.mjs`.
- `.impeccable/config.json` (commit it) holds shared detector ignores such as the file-scoped font waiver for vendored Temml CSS; personal overrides go in `.impeccable/config.local.json` (covered by `*.local` in `.gitignore`).
- `astro.config.mjs` imports `@astrojs/markdown-satteri`, which is absent from `package.json` — it resolves via npm hoisting from Astro. If an upgrade breaks it, install explicitly.
- `package.json` has no `allowScripts` field. If `npm install` warns about one, audit it, then approve with `npm approve-scripts <pkg> --no-allow-scripts-pin` (never version-pinned) or prune stale entries with `npm install-scripts prune`.
