# personal-website

Astro 7 static site (no adapter or backend), prerendered to `dist/` and deployed to Cloudflare Pages (`snow-viktor.pages.dev`). Node is pinned in `.node-version` — use it. Scripts are only `dev` / `build` / `preview` / `astro`: no lint, typecheck, test, or CI, and `astro check` is not configured (would need `@astrojs/check` + `typescript`).

## Before coding

- Skills are gitignored in `.agents/skills/`; restore with `npx skills experimental_install` from `skills-lock.json`. Load the matching skill first:
  - New page/section, redesign → `design-taste-frontend`; visual direction → `frontend-design`
  - Polish, motion, micro-interactions → `emil-design-eng`
  - Critique / audit / improve UI → `impeccable`; accessibility → `web-design-guidelines`; SEO/meta/CWV → `seo-audit`
- Read `PRODUCT.md` (archive-first truth — never invent bio, credentials, or testimonials) and `DESIGN.md` (tokens + named rules). When a token, size, or component snippet changes, sync `.impeccable/design.json` in the same change or the panel renders stale values.

## Commands & verification

- `npm run dev` — HMR; `npm run build` — static build to `dist/`; `npm run preview` — serve `dist/` (build first).
- `npm run build` is the only correctness gate: MDX custom-tag errors and content-schema mistakes surface there, not in dev.
- After UI edits, `& ".agents\skills\impeccable\scripts\impeccable.cmd" detect --json src public` must return `[]`.

## Commits

Imperative, capitalized, no period, ≤ 72 chars, primary change only — `Add` / `Fix` / `Replace` / `Refactor` / `Remove` (never "update" or "misc fixes"); no version in the subject. Blank line, then one `- ` bullet per change group (≤ 72 chars, imperative). Version bumps go in a body bullet; `package.json` `version` is the only place (no changelog).

## Config & content

- `src/config.ts` owns `SITE`, `NAV_LINKS`, `SOCIAL_LINKS`, `MATH`. `FONTS` only mirrors `--font-*` in `global.css` — nothing imports it, CSS is authoritative; keep them in sync.
- `src/content.config.ts` defines articles, projects, quotes. Quotes load from a single `src/content/quotes.yaml` via `file()`; category and quote order are authoring order, no ids. Filenames minus extension are routes. `draft: true` hides a quote from both `/quotes/` and the footer rotation, and hides articles/projects from listings, detail routes, and search.
- `footer: true` opts a quote into the footer rotation (falls back to all quotes if none flagged). `/quotes/` renders categories inline, no category nav; groups keep anchor ids.

## Pages & data flow

- `src/lib/content.ts` is the only content entrypoint (`getPublishedArticles/Projects`, `getQuoteCategories`, `groupByCollection`). Exception: `src/pages/api/search-index.json.ts` calls `getCollection` directly; draft filtering lives in `buildSearchIndex` (`src/lib/search.ts`).
- `/articles/` groups by `collection` with a sticky scroll-spy nav (text links, never pills; ungrouped first; nav order = section order); `/projects/` is one flat grid. Both detail routes compute prev/next in `getStaticPaths()` and pass them as props.
- `/search/` is client-only: lazy-imports MiniSearch and fetches the prerendered `/api/search-index.json`. `search-client.ts` is browser-only — never import server modules from a `<script>`; `import type { SearchDoc }` is erased and fine.
- `/rss.xml` is prerendered via `@astrojs/rss` from `getPublishedArticles()` + `articleSummary()` (shared with cards and article meta) — keep excerpts there, don't start a second pipeline.
- `isCjkChar()` (`src/lib/cjk.ts`) is the only CJK detector; reuse `truncate()`, `stripMarkdown()` / `stripForReading()`, `computeReadingTime()`, `formatDate()` from `utils.ts` (zh-TW display, ISO in `datetime`). Don't strip markdown with ad-hoc regexes.

## Markdown, fonts & assets

- Alerts (`alerts.ts`) and math (`mathml.ts`) are satteri mdast plugins registered in `astro.config.mjs`. CSS for build-transformed alerts (`.markdown-alert*`) and JS-injected nodes (`.search-result*`, MIDI notes) must stay unscoped in `global.css`.
- Fonts come from Fontsource packages (variable where available) — never hand-write `@font-face`. Imports are page-scoped: `BaseLayout` = Noto Sans/Serif + TC variables + Cascadia Mono; `ArticleLayout` = `@fontsource/iansui` (free-verse bodies only); any page with `<div lang="ja">` must import `@fontsource-variable/noto-sans-jp`.
- Font stack order is deliberate: Latin Noto precedes CJK TC/JP (CJK slices contain Latin glyphs too). Keep `global.css`, `FONTS` in `config.ts`, and `DESIGN.md` in sync.
- Math is Temml → MathML at build time (zero client JS). Fonts are self-hosted in `public/fonts/` with `@font-face` in `global.css`; vendored `temml-latin-modern.css` has no font URLs and is `@import`ed there. Updating Temml = re-copy its dist CSS and bump the header version.
- Diagrams are hand-authored SVGs in `src/assets/`, imported directly in MDX inside `<figure class="diagram">`; `role="img"` + `<title>` live in the SVG, no wrapper or `mdx.ts` registration. Photos use `<Image />`.
- `src/components/mdx.ts` default-exports `{ BookInfo, MidiPlayer }`; MDX detail pages must render `<Content components={components} />` or custom tags throw. `BaseLayout.astro` owns lang (`zh-Hant-TW`), dark chrome, head tags.
- `public/og.png` and `public/logo-512.png` come from `node scripts/generate-og.mjs` (needs network for font subsetting) — regenerate and commit after design changes.

## Card family

- `ArticleCard.astro`, `ProjectCard.astro`, and search results share one anatomy: meta top → title → `#` tags → full-width 1px rule → two-line summary. Change all three together; search-result CSS stays unscoped in `global.css`.
- `ProjectCard` reserves two summary rows (`min-height: calc(3.3rem + 1px)`) with a flex head so separators stay aligned even for a one-line summary like WALL-E.
- Homepage Browse/Random is an ambient card with a full-height vertical hairline and a static bottom `mask-image` fade — don't add a top rule or "fix" the fade.

## Conventions & gotchas

- `@/*` → `src/*`; dark theme only via CSS vars in `global.css`.
- Design rules in `DESIGN.md` are enforced by `detect`: no gradient text, one-sided accent bars, or resting shadows; orange = links/actions, gold = dates, green = collection, blue = book-note context.
- `trailingSlash: 'always'` — internal links end with `/`; anchored groups need `scroll-margin-top` clearing header + collection nav.
- Astro prefetch (`prefetchAll`, hover) and `experimental.clientPrerender` are on; nav links carry `data-astro-prefetch`. Don't strip these in `astro.config.mjs`.
- `.impeccable/config.json` is committed (shared detector ignores, e.g. the Temml CSS font waiver); personal overrides go in `.impeccable/config.local.json` (covered by `*.local` in `.gitignore`).
- `astro.config.mjs` imports `@astrojs/markdown-satteri`, absent from `package.json` — it resolves via npm hoisting from Astro. Install it explicitly if an upgrade breaks that.
- npm 11 may warn about `allowScripts`. `package.json` intentionally has no such field: audit the warning, then `npm approve-scripts <pkg> --no-allow-scripts-pin` (never version-pinned) or `npm install-scripts prune` for stale entries.
