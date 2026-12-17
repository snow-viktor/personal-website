---
name: SnowViktor personal website
description: Warm dark notebook — quiet chrome, amber accents, serif CJK voice.
colors:
  bg: "#0f0f11"
  bg-surface: "#131316"
  bg-card: "#17171b"
  text: "#ededf0"
  text-muted: "#aeaeba"
  text-dim: "#7e7e8b"
  text-quiet: "#a0a0ac"
  accent: "#e48a4a"
  accent-hover: "#ea944e"
  accent-muted: "rgba(228, 138, 74, 0.12)"
  accent-gold: "#d4a060"
  accent-gold-muted: "rgba(212, 160, 96, 0.12)"
  accent-blue: "#7a9ec0"
  accent-blue-muted: "rgba(122, 158, 192, 0.15)"
  accent-green: "#7aaa7a"
  accent-green-muted: "rgba(122, 170, 122, 0.15)"
  text-code: "#b4d4ac"
  border: "#363640"
  border-subtle: "#2a2a32"
  border-accent: "#42424d"
  mark-text: "#d6e4ef"
  hover-shadow: "rgba(0, 0, 0, 0.3)"
typography:
  display:
    fontFamily: "'Noto Serif', 'Noto Serif Variable', 'Noto Serif CJK TC', 'Noto Serif TC', 'Noto Serif TC Variable', serif"
    fontSize: "clamp(2.5rem, 1rem + 8vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  display-404:
    fontFamily: "'Noto Serif', 'Noto Serif Variable', 'Noto Serif CJK TC', 'Noto Serif TC', 'Noto Serif TC Variable', serif"
    fontSize: "6rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "'Noto Serif', 'Noto Serif Variable', 'Noto Serif CJK TC', 'Noto Serif TC', 'Noto Serif TC Variable', serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Noto Serif', 'Noto Serif Variable', 'Noto Serif CJK TC', 'Noto Serif TC', 'Noto Serif TC Variable', serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "'Noto Sans', 'Noto Sans Variable', 'Noto Sans CJK TC', 'Noto Sans TC', 'Noto Sans TC Variable', sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "'Noto Sans', 'Noto Sans Variable', 'Noto Sans CJK TC', 'Noto Sans TC', 'Noto Sans TC Variable', sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.05em"
  caption:
    fontFamily: "'Noto Sans', 'Noto Sans Variable', 'Noto Sans CJK TC', 'Noto Sans TC', 'Noto Sans TC Variable', sans-serif"
    fontSize: "0.625rem"
    fontWeight: 700
    letterSpacing: "0.08em"
  badge:
    fontFamily: "'Noto Sans', 'Noto Sans Variable', 'Noto Sans CJK TC', 'Noto Sans TC', 'Noto Sans TC Variable', sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 500
    letterSpacing: "0.05em"
  meta:
    fontFamily: "'Noto Sans', 'Noto Sans Variable', 'Noto Sans CJK TC', 'Noto Sans TC', 'Noto Sans TC Variable', sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
  small:
    fontFamily: "'Noto Sans', 'Noto Sans Variable', 'Noto Sans CJK TC', 'Noto Sans TC', 'Noto Sans TC Variable', sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
  note:
    fontFamily: "'Noto Sans', 'Noto Sans Variable', 'Noto Sans CJK TC', 'Noto Sans TC', 'Noto Sans TC Variable', sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
  base:
    fontFamily: "'Noto Sans', 'Noto Sans Variable', 'Noto Sans CJK TC', 'Noto Sans TC', 'Noto Sans TC Variable', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
  quote:
    fontFamily: "'Noto Sans', 'Noto Sans Variable', 'Noto Sans CJK TC', 'Noto Sans TC', 'Noto Sans TC Variable', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.8
  section:
    fontFamily: "'Noto Serif', 'Noto Serif Variable', 'Noto Serif CJK TC', 'Noto Serif TC', 'Noto Serif TC Variable', serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.3
  section-sm:
    fontFamily: "'Noto Serif', 'Noto Serif Variable', 'Noto Serif CJK TC', 'Noto Serif TC', 'Noto Serif TC Variable', serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
  headline-sm:
    fontFamily: "'Noto Serif', 'Noto Serif Variable', 'Noto Serif CJK TC', 'Noto Serif TC', 'Noto Serif TC Variable', serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.3
  mono:
    fontFamily: "'Cascadia Mono', monospace"
    fontSize: "0.875em"
  math:
    fontFamily: "'Latin Modern Math', 'Temml', math"
    fontSize: "1.02em"
  verse:
    fontFamily: "'Iansui', 'Noto Sans', 'Noto Sans Variable', 'Noto Sans CJK TC', 'Noto Sans TC', 'Noto Sans TC Variable', sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 2
    letterSpacing: "0.02em"
  ja:
    fontFamily: "'Noto Sans', 'Noto Sans Variable', 'Noto Sans CJK JP', 'Noto Sans JP', 'Noto Sans JP Variable', sans-serif"
rounded:
  sm: "4px"
  md: "8px"
  pill: "100px"
spacing:
  container: "0 1.5rem"
  section: "3rem"
  card: "1.125rem 1.25rem 0.875rem"
components:
  card:
    backgroundColor: "{colors.bg-card}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "{spacing.card}"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.text-quiet}"
    rounded: "0"
  type-badge:
    backgroundColor: "{colors.accent-green-muted}"
    textColor: "{colors.accent-green}"
    rounded: "{rounded.pill}"
  search-input:
    backgroundColor: "{colors.bg-card}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
  skip-link:
    backgroundColor: "{colors.text}"
    textColor: "{colors.bg}"
    rounded: "{rounded.sm}"
  mark:
    backgroundColor: "{colors.accent-blue-muted}"
    textColor: "{colors.mark-text}"
    rounded: "{rounded.sm}"
---

# Design System: SnowViktor personal website

<!-- SCAN: refreshed 2026-11-09 from src/styles/global.css, components, and pages (tags de-chipped to #-marked text; pills now reserved for type badges and the 404 button; second pass same day — footer quote cadence 7s/hover-pause, stretched-link cards, quotes index captured, serif quote tokens corrected to the sans reality). Third pass 2026-11-26: meta returned to the card top, tags under the title with the rule above the summary, and homepage actions in a split, bottom-faded card; search results synced to the same card anatomy. Qualitative names are descriptive, not user-confirmed. -->

## Overview

**Creative North Star: "The Warm Dark Notebook"**

A quiet, warm-dark reading surface where student-notebook writing is the entire point. Chrome recedes: one fixed hairline header, borderless text-first cards, and three amber-family accents used sparingly as metadata color, never as decoration. Serif CJK headings over a neutral sans body give the diary/essay content an editorial voice; monospace is reserved for navigation chrome and code. Playful details (WALL-E robots.txt, footer quote rotation, rickroll 404) are part of the identity — preserve them.

**Key Characteristics:**
- Dark-only, warm neutrals with amber/orange/gold/blue-green accents.
- Text-first cards; depth on hover only (lift + border shift).
- Serif display + sans body + mono chrome.

## Colors

Warm dark neutrals carry the page; three muted accents mark meaning (links/actions, metadata, book/type context).

### Primary
- **Burnt Orange** (#e48a4a, hover #ea944e): Links, primary actions, hover states, focus rings. The only accent allowed on interactive chrome.

### Secondary
- **Muted Gold** (#d4a060): Dates, bylines, and quotation voice (blockquote rule, footer quote marks). The metadata/aside color.
- **Dusty Blue** (#7a9ec0): Book-note context (`BookInfo` background tint), informational `Note` variant.
- **Sage Green** (#7aaa7a): Collection marks, project type badges.

### Neutral
- **Ink** (#0f0f11): Page background (also `theme-color`).
- **Raised Surface** (#131316): Inline code background.
- **Card Surface** (#17171b): Cards, search input, code blocks.
- **Paper Text** (#ededf0): Body text.
- **Muted Text** (#aeaeba): Summaries, descriptions.
- **Quiet Text** (#a0a0ac): Tags — one step below Muted Text so metadata never reads as body copy.
- **Dim Text** (#7e7e8b): Tertiary labels, placeholders, footer.
- **Hairlines** (#363640 borders, #2a2a32 subtle, #42424d accent): Structure only, never decoration.

### Tints
Each accent has one muted companion (12–15% alpha) used as a fill behind full-strength borders or text: orange = WARNING/CAUTION alerts, blue = NOTE/IMPORTANT alerts, BookInfo, and `<mark>` search highlights, gold = TIP alerts, green = type-badge fill. Tints are fills only — never text, never borders.

### Named Rules
**The Solid Text Rule.** No gradient text anywhere; emphasis comes from weight or size. (Settled in the 2026-09 de-slop pass.)
**The One Accent Rule.** One accent per element: an orange link never also carries a gold underline; metadata picks gold *or* green, not both.
**The Atmosphere Rule.** Gradients live in ambient surfaces only — currently the homepage hero glow (three layered brand-hue radials: orange 28%, blue 20%, gold 15%, all fading to transparent). The hero stretches under the fixed header so the glow meets the nav's bottom edge through its translucent blur; on mobile the hero surface is full-bleed (its margins cancel the browser's default body margin) while its text keeps the page gutter. Never on type, never page-wide, never animated.
**The Marker Rule.** The hero name's tail ("Viktor") carries a hand-marker highlight sweep (accent orange at 32%, hard stop, bottom third only). Highlights sit *behind* type; they never recolor it.

## Typography

**Display Font:** Noto Serif — Latin Noto Serif (system-first, then its Fontsource Variable webfont) leads before the CJK entries; the webfont's unicode-range scopes it to Latin codepoints. Then locally installed Noto Serif CJK TC / Noto Serif TC, Noto Serif TC Variable webfont (Fontsource).
**Body Font:** Noto Sans — Latin Noto Sans (system-first, then its Fontsource Variable webfont) leads before the CJK entries; the webfont's unicode-range scopes it to Latin codepoints. Then locally installed Noto Sans CJK TC / Noto Sans TC, Noto Sans TC Variable webfont (Fontsource).
**Label/Mono Font:** Cascadia Mono (self-hosted via Fontsource) — navigation, logo-adjacent chrome, code only.
**Verse Font:** Iansui (self-hosted via Fontsource) — `free verse`-tagged article bodies only; falls back into the body sans stack (Noto Sans → Noto Variable → Noto CJK TC → Noto Sans TC → TC Variable).
**JA Font:** Noto Sans — Latin Noto Sans (system-first, then its Fontsource Variable webfont) leads before the JP entries; then locally installed Noto Sans CJK JP / Noto Sans JP, Noto Sans JP Variable webfont (Fontsource), then generic `sans-serif` (no non-Noto platform JP fonts) — `lang="ja"` passages only.

**Character:** Editorial serif for headings and result titles; quote text stays in the body sans voice (italic for Latin runs); calm high-legibility sans body at a relaxed 1.7–1.8 line height suited to long CJK reading.

### Hierarchy
- **Display** (700, 3rem/2.25rem mobile, 1.1): Homepage hero name and 404 code only.
- **Headline** (600, 2.25rem, 1.3): Page/article `h1`.
- **Title** (600, 1.125rem, 1.3): Card titles, `h3`.
- **Body** (400, 1.0625rem, 1.7–1.8): Article and summary text.
- **Quote** (400, 0.875–1rem, 1.6–1.8): Footer rotation and quotes-index text — body sans, italic when `lang="en"`, never serif; the footer renders 0.875rem.
- **Label** (600–700, 0.6875–0.8125rem, 0.05–0.08em tracking, uppercase for Latin): Section headers, badges, alert labels, nav active states.

### Named Rules
**The Serif Voice Rule.** Headings, page titles, and search-result titles are always serif; UI chrome, metadata, and quote text are never serif.

## Layout

Narrow reading measure: 720px content column (`--max-width`), 960px for listings (`--max-width-wide`), 1.5rem gutters (0.75rem mobile). Homepage stacks one-column article cards and a two-column project grid collapsing to one column under 640px. Sections separate generously (3rem); related groups sit tight (0.75rem gaps). One breakpoint at 640px. Dates render `YYYY/MM/DD` via `Intl.DateTimeFormat('zh-TW')` with ISO `datetime` attributes.

## Elevation & Depth

Flat by default; depth is a hover response, not a resting state. Cards rest on tonal layering (card surface + 1px subtle border). On hover: border shifts to accent, 2px lift, soft black shadow (`0 4px 20px rgba(0,0,0,0.3)`).

### Named Rules
**The Flat-By-Default Rule.** Shadows appear only on hover/focus. Never a resting shadow under a border.

## Shapes

Gently rounded rects: 8px cards and inputs, 4px code and small elements, pills (100px) reserved for type badges and the 404 home button. Tags carry no shape — they are `#`-marked text. Callouts (markdown alerts, `BookInfo`) use a full 1px tinted border on a muted tint background — never a one-sided accent bar.

## Components

### Cards (ArticleCard, ProjectCard)
- **Character:** Quiet containers; content typeset, not decorated.
- **Shape:** 8px radius, 1.25rem padding, 1px subtle border.
- **Layout:** Meta (date + collection/type) returns to the top, followed by the title and left-aligned `#` tags. A full-width 1px `--border-subtle` rule separates that heading group from the two-line summary excerpt at the card bottom: 0.5rem above the rule, 0.5rem below. Project cards stretch to equal row height via a flex head that absorbs the slack, and the summary reserves two full line rows plus its own padding and border (`min-height: calc(3.3rem + 1px)`) so even a one-line excerpt keeps its rule aligned with its neighbor.
- **Link anatomy (stretched link):** the title anchor is the card's only link — the accessible name is the title alone — with an `::after` (`inset: 0`) stretching the hit area over the whole card. Title is paper at rest, accent on hover (mirroring the border); the 2px accent focus ring (2px offset) is drawn by that same `::after`, so it tracks the real click target.
- **Collection mark:** green dot (3px on cards, 4px in the article header) beside a lowercase collection name at the same size as the surrounding date (`0.8125rem` on cards, `0.875rem` in the article header) — green is the collection color.
- **Hover:** Accent border, translateY(-2px), soft shadow; the title link follows into accent.
- **Motion:** Scroll-linked `card-reveal` (opacity/translate, `animation-timeline: view()`), guarded by `prefers-reduced-motion`.

### Section actions (homepage)
- **Character:** The whole Latest Articles / Recent Projects section is the entry point into the archive, not just its heading.
- **Style:** At the section foot sits a card-like surface (`--bg-card`, 1px `--border-subtle`, 8px radius, 1.25rem padding) with no top rule. Browse left / Random right in a `1fr 1fr` grid, each centered within its own half and divided by a full-height 1px vertical hairline; under 640px they stack and the hairline is hidden. The whole surface — fill, borders, and divider — fades out over the bottom 2.5rem via a static `mask-image` linear gradient; content sits above the fade so text and focus rings stay crisp. No hover lift on the container; only the two actions answer the pointer (accent on hover, arrow nudges 0.2rem, 2px accent focus ring). No pills, fill, or resting shadow.
- **Random article:** The button fetches the prerendered `/api/search-index.json`, filters to `type === 'article'`, and navigates to a randomly picked URL; a failed or empty fetch falls back to `/articles/`. The button is disabled while loading. No new endpoint or client dependency.

### Tags / Type badges
- **Tags:** Unshaped metadata text — no fill, border, or radius: 0.75rem `--text-quiet` at line-height 1.4 so wrapped rows stay tight, with a `#` marker in `--text-dim` generated by `::before` (not selectable, not announced, absent from copied text and schema). Gold is reserved for dates/bylines, so tags read as taxonomy rather than a second date. All tags shown per card, wrapping to multiple lines.
- **Type badges:** Pill, green tint fill, 1px green-mix border, uppercase 0.6875rem.

### Blockquote
- **Character:** Editorial aside, not a callout.
- **Style:** No border; a 2px gold vertical rule left of the content, muted text (no italics — CJK has no true italic and the synth-slant reads as noise).

### Alerts (NOTE/TIP/IMPORTANT/WARNING/CAUTION)
- **Source:** GitHub-style `> [!NOTE]` blockquotes, transformed at build time by `src/lib/alerts.ts` into semantic `<aside role="note">` (an alert is not a quotation, so never `<blockquote>`).
- **Style:** Full 1px border in the variant color at 35% mix over its muted tint; tiny uppercase label naming the variant. NOTE/IMPORTANT share info-blue, TIP is gold, WARNING/CAUTION share caution-orange.

### BookInfo
- **Style:** Dusty-blue tint panel, full 1px blue-mix border; author in gold, title serif semibold, publisher/date/ISBN as dim `．`-joined detail line.

### Math
- **Character:** Pre-rendered Temml MathML (zero client JS), inherits body text color so the dark theme is free.
- **Style:** Latin Modern Math (`--font-math`) at 1.02em for optical match to body; `Temml.woff2` covers `\mathscr` + prime alignment. Structural correction rules vendored in `src/styles/temml-latin-modern.css` (loaded via `@import` in `global.css`, no font URLs inside — its `@font-face` declarations live in `global.css`); fonts self-hosted in `public/fonts/`. Display math scrolls horizontally on overflow.

### Verse
- **Character:** Handwritten voice for `free verse`-tagged articles; body only.
- **Style:** Self-hosted Iansui Regular (`--font-verse`, OFL-1.1, Fontsource package imported in `ArticleLayout.astro`) at 1.125rem with a relaxed 2.0 line height. Headings and metadata keep their existing faces (Serif Voice rule still holds).
- **Summary:** Chinese-dominant `free verse` articles show line breaks as `／` and paragraph breaks (blank lines) as `／／` in card excerpts; runs of blank lines collapse to one `／／`. Other articles keep space-joined excerpts.

### Japanese
- **Character:** Japanese passages are rare; they get their own stack, never the global one.
- **Style:** Wrap the passage in `<div lang="ja">` — `:lang(ja)` applies `--font-ja` (mirrors `--font` with TC → JP: Latin Noto Sans plus its Fontsource Variable webfont first, then locally installed Noto CJK JP siblings, Noto Sans JP Variable webfont, generic `sans-serif` last; no non-Noto platform JP fonts). The page/layout must `import '@fontsource-variable/noto-sans-jp'`. Furigana uses `<ruby>base<rt>reading</rt></ruby>`, never parenthesised readings.

### Diagrams
- **Character:** Hand-authored static SVG figures, inlined at build time with zero client JS (mermaid removed 2026-09: its dynamic-import chunks 409'd after deploys and renders stalled mid view-transition).
- **Convention:** `.svg` files live in `src/assets/` and are used as components via direct MDX import (`import DepsDiagram from '../../assets/x.svg'` + `<DepsDiagram />` inside `<figure class="diagram">`) — no wrapper component, no `mdx.ts` registration. Photos (when they appear) go the same folder but render via `<Image />` from `astro:assets` for build-time optimization.
- **Style:** Transparent ground, body sans text in paper, dim edges; per-diagram accent colors live in that figure's own fills/strokes. Vertical flow only, `max-width: 100%` so narrow screens never overflow. Each figure carries `role="img"` + `<title>`, with the dependency statement repeated as prose below for readers and search.

### MidiPlayer
- **Character:** No MIDI JS in the bundle. `<midi-player>`/`<midi-visualizer>`/Magenta core load from jsDelivr (README-documented combine URL: Tone 14.7.58 + @magenta/music 1.23.1 + html-midi-player 1.6.0) when the player figure approaches the viewport (IntersectionObserver, 200px margin); the SoundFont already streamed from Google at playback, so CDN use is not new.
- **Convention:** MIDI lives in `src/assets/` and is imported with `?url` in MDX (`import anthemMidi from '../../assets/….mid?url'` → `<MidiPlayer src={anthemMidi} />`), so the output filename is content-hashed; registered in `src/components/mdx.ts`, same as `BookInfo`. Binding is explicit `addVisualizer()` in the component script, run on the injected CDN script's `load` event — after both element classes are registered, so it never matches an unresolved `<midi-visualizer>`.
- **Style:** Card surface + full 1px subtle border; `::part()` overrides for orange play/seek, gold time, flat loading state. This component is exempt from the One Accent Rule: piano-roll notes are colored per instrument family via `rect.note[data-instrument]` selectors — melody (0) orange, countermelody (3) dusty blue, strings (2) gold-grey and guitar/bass (1, 4) green-grey mixes, pianos (5–7) dim grey base; sounding notes keep their instrument color with a paper outline via `rect.note.active` (the inverse of the light-background example's black outline — no orange recolor). (`data-instrument` is 0-based over non-empty tracks.) No download link — readers get the file from the source links in the entry. SoundFont samples stream from Google on first load — disclosed in the caption, not hidden.

### Navigation
- **Header:** Fixed, 2.75rem, 50%-transparent bg blur over hairline bottom border; mono type; muted links, full-text on hover/active. Mobile collapses Search to icon-only (label hidden, icon retained with `aria-label` intact on the link text).
- **Skip link:** Off-canvas until `:focus-visible`, then solid paper-on-ink pill top-left.
- **Footer:** Social icons (labeled, dim in a 2rem circle that gains an accent-tint chip on hover), a Quotes link to `/quotes/` (dim, hairline underline, accent on hover), rotating quote (7s interval; random order after the server-rendered first quote; pauses on hover only — focus pausing was removed as a no-op; static under reduced-motion; 0.4s opacity fade; per-language marks `「」` for zh / curly quotes otherwise, gold at 60% opacity, same size as the text), license line.

### Collection nav (articles index)
- **Character:** Sticky category jump-list; the page's table of contents. Ordered exactly as the sections below (ungrouped first); no "all" entry — it is not a category.
- **Style:** Sticks under the fixed header (`top: 2.75rem`) with blur and a hairline bottom border, mirroring the header bar. Items are quiet text links (muted → paper on hover, collection-green with an underline bar when active — green is the system's collection color, matching `ArticleCard` marks), never pills. Active section tracked by IntersectionObserver scroll-spy; without JS the items are plain anchor links. Anchored groups carry `scroll-margin-top` clearing both bars.

### Quotes index (/quotes/)
- **Character:** The archive's appendix — a flat typographic list, no cards.
- **Category heading:** Serif `h2` at 1rem, uppercase, muted, with a 1px `--border-accent` underline and a 5px accent dot at the rule's right end; dim category count beside it.
- **Quote item:** Body sans at 1rem/1.8, italic when `lang="en"`; source as a dim `—`-prefixed 0.8125rem line. Anchored groups carry `scroll-margin-top` (3.5rem — clears the fixed header; this page has no collection nav).

### Search input
- **Style:** Card-surface fill, 1px border, 8px radius; placeholder ends with `…`, `autocomplete="off"`, `spellcheck="false"`, `aria-label` + polite live status line.
- **Focus:** Accent border plus 2px accent `:focus-visible` outline (never `outline: none` alone).
- **Match highlight:** Query matches in results wrap in `<mark>` — blue tint fill (`#d6e4ef` text, 4px radius, small padding); the highlight sits behind the text and never recolors it with the accent.

### Search result
- **Character:** Same card family as ArticleCard / ProjectCard; injected as HTML at runtime, so its styles live unscoped in `src/styles/global.css`.
- **Layout:** Type badge + date at the top, serif title, left-aligned `#` tags under it, then the same full-width 1px `--border-subtle` rule before the two-line snippet (0.5rem above, 0.5rem below). Padding matches the other cards (`1.125rem 1.25rem 0.875rem`); hover lift, accent border and 2px focus ring are unchanged.

## Do's and Don'ts

### Do:
- **Do** keep new surfaces to the three accents with their fixed meanings (orange = action, gold = metadata, blue/green = context).
- **Do** use `src/lib/content.ts` + `isCjkChar()`-based helpers for any listing, date, or reading-time work.
- **Do** put styles for JS-injected nodes (search results) in `src/styles/global.css`, unscoped.
- **Do** end internal links with `/`, except `public/` static files.

### Don't:
- **Don't** use gradient text, one-sided accent bars, kickers/eyebrows, or hard offset shadows — removed deliberately in 2026-09.
- **Don't** add resting shadows, nested cards, or a second breakpoint without a measured reason.
- **Don't** invent author biography, credentials, or testimonials in copy.
- **Don't** import server-only modules into client `<script>` blocks.
