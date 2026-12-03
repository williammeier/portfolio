# 04 — Architecture and design

This document covers the parts that make the site feel like a product rather than a
collection of components: design direction, tokens, content model, i18n, SEO, performance,
accessibility and analytics.

## 1. Design direction

The current site is dark-first with a teal accent (`#13b4be`). v2 should keep the recognition
value of the teal but change the overall composition so it does not look like a template.

### Recommended: editorial / technical

- **Light-first**, warm paper background, near-black ink, teal accent.
- Strong editorial typography: one display face for headlines, one grotesk for body.
- Thin rules, generous whitespace, asymmetric but disciplined layouts.
- Case studies treated like magazine spreads: large images, short captions, clear sections.
- Subtle grid/texture details that signal craft without becoming decoration.
- Dark mode is a full mirror, not an afterthought.

Why: it differentiates from the current dark portfolio, reads well for long case studies and
still feels technical. It also photographs well in screenshots and social previews.

### Alternatives

| Direction | Description | Best when |
| --- | --- | --- |
| **Dark technical** | Near-black surfaces, teal/lime accent, monospace labels, grid lines | You want continuity with the current identity |
| **Minimal gallery** | White space, very large project imagery, small type, almost no chrome | The work is visually strong and speaks for itself |
| **Editorial / technical** | Warm light surfaces, ink, teal accent, magazine-like case studies | You want to tell stories and stand out (recommended) |

Pick one before building components. Collect 5–8 references (not to copy, but to align on
density, typography and motion). Decide what the site should **not** look like: generic
purple-gradient developer portfolio, glassmorphism cards everywhere, giant hero text with no
content, autoplaying video.

## 2. Design system

### Principles

1. **Content first.** Layout serves the work; decoration never competes with it.
2. **One accent.** Teal is the signal color. Everything else is ink, paper and muted tones.
3. **Type does the heavy lifting.** Hierarchy comes from scale, weight and spacing, not from
   boxes and shadows.
4. **Motion is seasoning.** Short, purposeful, removable.
5. **Accessible by default.** Every component ships with focus, keyboard and reduced-motion
   behavior.

> Styling constraint: Tailwind CSS 4 plus semantic CSS variables only. No SCSS, Bootstrap or
> Vuetify.

### Color tokens

Use semantic CSS variables, not raw hex values in components. Example starting point:

```css
:root {
  --color-bg: #f6f4ef;          /* warm paper */
  --color-surface: #ffffff;
  --color-surface-muted: #efebe3;
  --color-text: #161616;
  --color-text-muted: #5f5b55;
  --color-border: #ddd7cc;
  --color-accent: #0f9fa8;      /* graphics, large areas */
  --color-accent-strong: #0a737a; /* links and text; meets contrast on light */
  --color-accent-contrast: #ffffff;
}

.dark {
  --color-bg: #121010;
  --color-surface: #1a1818;
  --color-surface-muted: #242121;
  --color-text: #f4f1ea;
  --color-text-muted: #aaa39a;
  --color-border: #302b28;
  --color-accent: #2dd4dd;
  --color-accent-strong: #5ee7ee;
  --color-accent-contrast: #082f33;
}
```

Important: the current brand teal `#13b4be` has low contrast on white. Do not use it for
small text or links on light backgrounds. Use `--color-accent-strong` for text and reserve
the brighter teal for graphics, borders and large surfaces. Verify every pair with a contrast
checker (target 4.5:1 for body text, 3:1 for large text and UI boundaries).

### Typography

- **Display:** `Instrument Serif`, `Fraunces` or `Newsreader` for an editorial feel; or a
  strong grotesk such as `Space Grotesk` / `Archivo` for a more technical feel.
- **Body:** `Inter`, `Geist` or `Source Sans 3`.
- **Mono (optional):** `JetBrains Mono` or `IBM Plex Mono` for labels, dates and code.
- Maximum two families plus one mono. Do not load every weight. Use 400/500/600 for body
  and 400/600 for display; subset latin and latin-ext (Portuguese accents).
- Use `@nuxt/fonts` for self-hosting and preload only the hero weight.

Suggested scale (fluid with `clamp()`):

| Token | Size | Use |
| --- | --- | --- |
| `text-xs` | 12 px | Labels, metadata |
| `text-sm` | 14 px | Captions, secondary UI |
| `text-base` | 16 px | Body |
| `text-lg` | 18–20 px | Lead paragraphs |
| `text-2xl` | 24–28 px | Card titles |
| `text-4xl` | 36–44 px | Section titles |
| `text-6xl` | 56–80 px | Hero |

### Spacing, layout, shape

- 4 px base spacing scale; use multiples (4, 8, 12, 16, 24, 32, 48, 64, 96, 128).
- Container: max-width 1200–1280 px, 24 px gutters on mobile, 32–48 px on desktop.
- 12-column grid on desktop; single column on mobile. Editorial layouts may use 5/7 or 4/8
  splits instead of always 6/6.
- Section padding: `clamp(4rem, 8vw, 8rem)` vertical.
- Radius: pick one language. Suggested: 8 px for cards/inputs, 999 px for pills, 0 for
  editorial images. Avoid mixing 4/8/12/16 randomly.
- Elevation: prefer 1 px borders and subtle shadows. No heavy glassmorphism.
- Max line length: 60–75 characters for body text.

### Components

Build these as small, typed components with explicit variants:

| Component | Variants / states |
| --- | --- |
| `Button` | primary, secondary, ghost; sm/md/lg; hover, focus, active, disabled, loading |
| `Link` | inline, arrow, external indicator |
| `Badge` | stack tag, status |
| `Card` | project, experience |
| `SectionHeader` | eyebrow, title, description, optional action |
| `IconButton` | theme, menu, social; always has an accessible name |
| `Navbar` | desktop, mobile drawer, scrolled state |
| `LanguageSwitcher` | EN/PT, preserves route |
| `ThemeToggle` | light/dark/system, `aria-pressed` |
| `ProjectCard` | featured, default, compact |
| `CaseStudyHeader` | title, meta, cover |
| `Prose` | Markdown content, headings, lists, code, images |
| `Footer` | links, socials, copyright |
| `SkipLink` | visible on focus |

Every interactive component must define hover, focus-visible, active and disabled states.
Empty, loading and error states are required for anything asynchronous. Prefer native
elements (`button`, `a`, `details`, `dialog`) before ARIA.

### Motion

- Durations: 150 ms for hover/focus, 250 ms for reveals, 400 ms maximum for page-level
  transitions.
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)` for entrances; linear/ease for opacity.
- Reveal content once when it enters the viewport; do not replay on every scroll direction.
- No scroll-jacking, no long parallax, no cursor-following blobs, no autoplay video with
  sound.
- Respect `prefers-reduced-motion: reduce`: remove transforms, keep opacity changes minimal,
  disable smooth scrolling.
- Use CSS for simple hovers and transitions; use `motion-v` only for orchestrated sequences.
  Wrap it in a composable that checks reduced motion.

### Imagery

- Project screenshots in a consistent 16:10 or 4:3 frame, ideally inside a neutral browser
  chrome mockup or a cropped composition.
- Export at 2x, compress to AVIF/WebP, provide width/height to avoid CLS.
- Hero image ≤ 150 KB; each project cover ≤ 200 KB; gallery images lazy-loaded.
- Alt text describes the content, not “project screenshot”.
- Dark/light variants only if the image needs it; otherwise use a neutral frame.

### Dark mode and themes

- Default preference: `system` (respect the OS), not forced dark.
- Persist the user’s choice; avoid a flash of the wrong theme by applying the class before
  paint (the `@nuxtjs/color-mode` module handles this).
- Use the same semantic tokens in both themes; do not write per-component dark overrides
  unless the component genuinely needs a different treatment.
- Test pure black/white, forced colors mode, and 200% zoom.

## 3. Content model

Two options:

### Option A — Typed TypeScript data (recommended for MVP)

Good when project descriptions are short and the site has fewer than ~10 projects.
Fast, no extra module, fully typed, easy to import at build time.

```ts
// app/data/projects.ts
export interface Project {
  slug: string
  translationKey: string
  locale: 'en' | 'pt'
  title: string
  summary: string
  year: number
  role: string
  timeline?: string
  stack: string[]
  cover: { src: string; alt: string; width: number; height: number }
  gallery?: { src: string; alt: string; width: number; height: number }[]
  links?: { live?: string; code?: string }
  featured?: boolean
  order?: number
  confidential?: boolean
}
```

### Option B — `@nuxt/content` (recommended if case studies are long-form)

Good when each case study is a Markdown/MDC document with headings, images and callouts.
Adds a content database at build time but gives a great authoring experience and a path to a
blog. Define a `projects` collection with a schema and query by locale + slug.

**Decision rule:** if you will write more than ~500 words per project, use `@nuxt/content`.
If not, keep typed data. Do not maintain both systems for the same content.

### Shared data

| File | Contents |
| --- | --- |
| `app/data/site.ts` | Name, role, description, email, socials, CV URL, site URL, OG image |
| `app/data/experience.ts` | Company, role, period, location, highlights, stack IDs |
| `app/data/stack.ts` | Canonical name, icon, color, category, URL |
| `content/projects/*` | Case studies, if using `@nuxt/content` |

Rules:

- One source of truth for each fact. Do not duplicate the same text in a JSON file and a
  translation file.
- Translated content lives with its locale, not as `title_pt` fields next to `title`.
- Validate content at build time with TypeScript/Zod so a missing slug or image fails CI.
- Keep images in `public/images/projects/<slug>/` with predictable names.

## 4. Internationalization

### Strategy

Use `@nuxtjs/i18n` with:

- `defaultLocale: 'en'`
- `strategy: 'prefix_except_default'` → EN at `/`, PT at `/pt`
- Locales: `en`, `pt` (use `pt-BR` if you want to be explicit; keep it consistent in
  `hreflang` and metadata)
- `detectBrowserLanguage`: optional. If enabled, redirect only on the root and remember the
  choice with a cookie; never redirect deep links automatically.
- `useLocaleHead()` for `lang`, canonical and `hreflang` tags.

This changes PT URLs from the current unprefixed URLs to `/pt/...`. English URLs stay the
same, so existing bookmarks and search results for the English site keep working. Add a
client-side notice or redirect only if old PT URLs were shared widely.

### Translation workflow

- JSON locale files organized by namespace: `common`, `nav`, `home`, `about`, `projects`,
  `contact`, `seo`, `a11y`.
- Keep keys semantic (`home.hero.ctaWork`), not English sentences.
- A Vitest test compares key sets recursively and fails on missing/extra keys.
- Dates and numbers use `Intl` via `useI18n`; do not hardcode month names.
- The language switcher uses `switchLocalePath(route)` so the user stays on the same page.
- Provide an accessible label for the switcher, not just “EN/PT”.
- `hreflang`: `en`, `pt-BR`, `x-default` (English).

### What gets translated

Translate the UI, page copy, case-study summaries and long-form case studies. Project names,
company names and technology names generally stay as-is. Code snippets and diagrams can
remain in English with a localized caption.

## 5. SEO

Use `@nuxtjs/seo` plus Nuxt’s built-in head management.

### Per-page metadata

- `title` (≤ 60 characters), `description` (≤ 160 characters), canonical URL.
- Open Graph: title, description, image (1200×630), type, locale, alternate locales.
- Twitter/X card: `summary_large_image`.
- `hreflang` for EN/PT and `x-default`.
- `lang` attribute on `<html>` from the active locale.

### Site-wide

- `sitemap.xml` with both locales and all project pages.
- `robots.txt` allowing all crawlers; point to the sitemap.
- JSON-LD: `Person` + `WebSite` on home, `ProfilePage` on about, `CreativeWork` or `Article`
  on case studies.
- A static 404 page with a real 404 status (GitHub Pages serves `404.html`).
- Clean, stable slugs. Add redirects/aliases before changing a published slug.
- Open Graph image template that includes the page title and your name; generate at build
  time or use a static fallback.

### URL rules

- No trailing-slash inconsistency; test both forms.
- No `.html` in public URLs.
- No duplicated content between `/` and `/pt` beyond the translation itself; canonical and
  `hreflang` handle the relationship.
- If a custom domain is adopted, update `siteUrl`, canonical URLs, sitemap and Search Console
  in the same release.

## 6. Performance

### Budgets

| Asset | Budget |
| --- | --- |
| Route entry JS (gzip) | ≤ 150 KB |
| Route CSS (gzip) | ≤ 30 KB |
| Hero image | ≤ 150 KB |
| Project cover | ≤ 200 KB |
| Fonts (all weights, woff2) | ≤ 120 KB |
| Total initial page weight | ≤ 1 MB |
| LCP (mobile, 4G) | < 2.0 s |
| CLS | < 0.05 |
| INP | < 200 ms |
| Lighthouse Performance (mobile) | ≥ 95 |

### Techniques

- **SSG everything.** `nuxt generate` pre-renders HTML and payload; no client-side data
  fetching for static content.
- **Remove the heavy UI layer.** No Vuetify, no `@mdi/font`. Reka UI is headless and
  tree-shakeable; icons are on-demand SVGs.
- **Images:** `@nuxt/image` with the static provider, AVIF/WebP, explicit dimensions,
  `sizes`, lazy loading below the fold, `fetchpriority="high"` for the hero only.
- **Fonts:** `@nuxt/fonts`, subset latin + latin-ext, preload only the critical weight,
  `font-display: swap`.
- **Code splitting:** let Nuxt split by route; keep heavy libraries out of the home route;
  lazy-load below-the-fold interactive pieces.
- **Prefetching:** `NuxtLink` prefetches visible links by default; do not disable it globally.
- **Third parties:** analytics only, loaded after interaction or with a lightweight script.
  No chat widgets, heatmaps or A/B testing on a portfolio.
- **Caching:** GitHub Pages serves HTML with a short cache window. Hashed assets are safe to
  cache long-term, but GitHub Pages does not support custom headers. If fine-grained caching
  or security headers matter, Cloudflare Pages is the better host (see deployment doc).

### Measurement

- `nuxi analyze` for bundle composition.
- Lighthouse in Chrome DevTools (mobile preset) on home and a case study.
- WebPageTest for a real-device trace if a page feels slow.
- Check the network panel for accidental large payloads, duplicate fonts and uncompressed
  images.

## 7. Accessibility

Target: **WCAG 2.2 AA**.

### Non-negotiables

- Semantic landmarks: `header`, `nav`, `main`, `footer`; one `h1` per page; logical heading
  order.
- Skip link to `#main-content` as the first focusable element.
- Visible `:focus-visible` ring on every interactive element, not removed by CSS resets.
- Keyboard support for the mobile menu, theme toggle, language switcher and any dialog:
  Enter/Space activate, Escape closes, focus returns to the trigger, focus is trapped inside
  an open modal.
- `aria-expanded` and `aria-controls` on the menu button; `aria-current="page"` on the active
  nav item.
- Icon-only buttons have an accessible name (`aria-label` or visually hidden text).
- Color is never the only signal. Links are underlined or otherwise distinguishable.
- Contrast: 4.5:1 body text, 3:1 large text and UI boundaries. The bright teal fails on
  white for text; use the darker accent token.
- Target size: at least 24×24 CSS px for pointer targets (44×44 recommended for primary
  actions).
- Respect `prefers-reduced-motion`; avoid autoplay, flashing and scroll-jacking.
- Images have meaningful alt text; decorative images use `alt=""`.
- Forms (if added later): visible labels, error text tied with `aria-describedby`, no
  placeholder-only labels.
- Works at 200% zoom and 320 px width without horizontal scrolling.
- Language changes update the `lang` attribute.

### Testing

- axe DevTools or `@axe-core/playwright` on home, projects, case study, about and 404.
- Keyboard-only pass: tab order, menu, theme, language, project links.
- Screen reader spot check (NVDA on Windows, VoiceOver on macOS/iOS).
- Forced colors / high contrast mode.
- Lighthouse accessibility score is a signal, not a substitute for the manual pass.

## 8. Analytics

| Option | Cost | Cookies | Notes |
| --- | --- | --- | --- |
| Cloudflare Web Analytics | Free | No | Best if the domain is on Cloudflare; lightweight |
| Plausible | Paid (self-host possible) | No | Simple, privacy-friendly |
| Umami | Free self-host / paid cloud | No | Good if you want to own the data |
| GA4 | Free | Yes | Powerful, heavier; needs Consent Mode v2 where required |

Recommendation: cookieless analytics. Track page views plus a few events:

- `cv_download`
- `project_link_click` (with project slug and destination)
- `contact_click` (email, LinkedIn, GitHub, WhatsApp)
- `language_switch`

Do not send personal data, query strings with emails, or user IDs.

## 9. Testing and quality gates

| Layer | Tool | What it covers |
| --- | --- | --- |
| Lint | ESLint + `@nuxt/eslint` | Vue/Nuxt rules, unused imports, consistency |
| Format | Prettier | Markdown, JSON, CSS, Vue |
| Types | `nuxt typecheck` / `vue-tsc` | Data models, props, i18n keys |
| Unit | Vitest | Utilities, data transforms, i18n key parity |
| Component | Vitest + `@vue/test-utils` | Buttons, cards, switcher behavior |
| E2E | Playwright | Home, nav, theme, language, project page, 404 |
| A11y | axe + manual | Key pages |
| Links | `@nuxtjs/seo` link checker or a CI script | Internal/external broken links |
| Performance | Lighthouse CI (optional) | Budget regressions |

Minimum CI for every PR into `v2`:

1. `lint`
2. `typecheck`
3. `test`
4. `generate` (proves the static build works)
5. Link check (can run nightly if external sites are flaky)

## 10. Architecture decisions to keep

- Static output is the contract. Every feature must work with `nuxt generate`; no server
  routes, no runtime secrets, no database.
- Content is data, not layout. Components receive typed props; pages compose sections.
- Base URL is environment-driven. No hardcoded `/portfolio/`.
- One locale file per language, one content source per fact.
- Accessibility and performance budgets are release criteria, not post-launch tasks.
