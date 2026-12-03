# 04 — Architecture and design

This document describes the implemented v2 architecture and design system. The visual source
of truth is [`app/assets/css/main.css`](../app/assets/css/main.css); content lives in
[`app/data/portfolio.ts`](../app/data/portfolio.ts).

## 1. Design direction

**Dark editorial / atmospheric.**

- Deep navy and near-black surfaces, ice-white type and a single blue signal color.
- High-contrast serif display, geometric sans body and monospaced metadata.
- Hero composition: “Based in Brazil” and the role above the name, the last name in blue and
  offset to the right on desktop, and the core stack aligned with the description.
- Thin rules, numbered sections and generous vertical space.
- A subtle grid, radial glow and slow orbital ring create the atmosphere.
- Project screenshots sit in neutral browser frames at their natural aspect ratio.
- The first pass is dark-only. A light theme is deferred until the direction is locked.

The signature is the combination of the atmospheric field, the numbered section rhythm and
the natural-ratio project frames — not a generic card grid.

## 2. Design tokens

### Color

Defined in `app/assets/css/main.css` under `@theme`:

| Token | Value | Use |
| --- | --- | --- |
| `--color-void` | `#04070d` | Page background |
| `--color-abyss` | `#070d17` | Subtle raised surfaces |
| `--color-deep` | `#0b1422` | Image/card surfaces |
| `--color-ice` | `#f2f5fa` | Primary text |
| `--color-mist` | `#98a6ba` | Secondary text |
| `--color-line` | `rgba(226, 236, 255, 0.12)` | Rules and borders |
| `--color-signal` | `#7fb0ff` | Single accent: status, active nav, emphasis |
| `--color-signal-soft` | `rgba(127, 176, 255, 0.12)` | Accent washes |

Color is scarce: structure comes from ink, mist and rules; blue communicates state and
identity. The atmospheric glow uses blue gradients but does not introduce a second UI accent.

### Typography

| Role | Family | Weights |
| --- | --- | --- |
| Display | **Instrument Serif** | 400 normal + italic |
| Body | **Manrope** | 400 / 500 / 600 |
| Labels and metadata | **JetBrains Mono** | 400 / 500 |

- `--text-hero`: `clamp(4.75rem, 15vw, 13.5rem)`
- `--text-section`: `clamp(2.75rem, 6vw, 5.5rem)`
- `--text-display`: `clamp(2rem, 4vw, 3.5rem)`
- Body copy: 16–18 px, line-height around 1.5–1.8.
- Large headings use tight tracking (`-0.03em` to `-0.045em`) and balanced wrapping.
- Fonts are self-hosted through `@nuxt/fonts`; only latin and latin-ext subsets are emitted.

### Spacing, layout and shape

- 4 px base spacing scale.
- Container: max-width 1500 px; 24 px gutters on mobile, 40 px on tablet, 64 px on desktop.
- Section padding: 96 px mobile, 128 px tablet, 160 px desktop.
- Header height: 72 px, fixed with a translucent backdrop.
- Radius: 0.75 rem for cards, fully rounded pills for controls.
- Depth: borders plus whisper-quiet surface shifts. No heavy shadows or glassmorphism.
- Body line length is capped around 60–75 characters.

### Brand assets

- `app/components/site/LogoMark.vue` — inline W monogram with the blue signal dot.
- `public/favicon.svg` — scalable favicon with a dark tile and literal colors.
- `public/favicon-16x16.png`, `public/favicon-32x32.png` — raster fallbacks.
- `public/apple-touch-icon.png` — 180 px iOS home-screen icon.
- The header monogram uses `currentColor` for the W and border; the dot uses
  `var(--color-signal)`, so it follows the blue accent.

## 3. Components

| Component | Responsibility |
| --- | --- |
| `LogoMark` | Geometric W monogram with a blue signal dot; shared by the header and favicon |
| `SiteHeader` | Fixed header, monogram, desktop section nav, language switch, mobile trigger |
| `SiteMobileMenu` | Full-screen native `<dialog>` menu with focus trap, Escape and focus return |
| `SectionHeading` | Numbered eyebrow, large serif heading and optional description |
| `RevealOnScroll` | IntersectionObserver reveal that skips reduced-motion users |
| `ProjectShowcase` | Editorial project row with browser frame, natural-ratio image and links |
| `SiteFooter` | Copyright, back-to-top and build credit |
| `AppButton` | Reka UI primitive wrapper available for future actions |

### Navigation behavior

- Desktop nav shows five numbered sections: Profile, Experience, Work, Stack, Contact.
- The active section is tracked with an IntersectionObserver and marked
  `aria-current="location"`.
- The mobile menu uses a native `<dialog>`, not a custom overlay. It gets a focus trap,
  Escape-to-close, backdrop click, focus return and body scroll lock for free.
- Anchor targets use `scroll-margin-top` so the fixed header does not cover the heading.

### Motion

- Hero entrance: 800 ms, staggered 0 / 90 / 210 / 330 ms.
- Section reveals: 700 ms, opacity + 20 px translate, once per element.
- Menu: 220 ms entrance; backdrop fade.
- Orbital ring: 50 s rotation.
- `prefers-reduced-motion: reduce` disables movement, transitions and the orbit.
- Only `transform` and `opacity` are animated.

## 4. Content model

Content is **static and typed** in `app/data/portfolio.ts`.

```ts
export const portfolio: Record<Locale, PortfolioContent> = {
  en: { /* ... */ },
  pt: { /* ... */ },
}
```

- `PortfolioContent` covers metadata, labels, navigation, hero, profile, experience, work,
  stack, contact and footer.
- English and Portuguese live side by side in the same typed file.
- There are no JSON data files and no runtime content fetching.
- Adding a project means editing one array in both locales, not changing layout code.
- Project images live in `public/images/projects/` as pre-optimized WebP files.

## 5. Internationalization

- `@nuxtjs/i18n` with `strategy: 'prefix_except_default'`.
- English at `/`; Portuguese at `/pt`.
- Locale state and `setLocale` drive the content object; there are no locale message files.
- `<html lang>` is updated in `app/app.vue` from the active locale.
- The header and mobile menu expose a language switch with `aria-pressed`.
- Canonical URLs and `hreflang` are generated by the SEO layer.

## 6. SEO

- `@nuxtjs/seo` provides sitemap, robots, schema.org and link checking.
- The home page sets title, description, Open Graph and Twitter metadata with `useSeoMeta`.
- `app.head.titleTemplate` is `%s`, so titles are not duplicated with the site name.
- Canonical URL for the repository page: `https://williammeier.github.io/portfolio`.
- Sitemap index includes EN and PT home pages with `hreflang`.
- `robots.robotsTxt` is disabled while the site lives under `/portfolio/`; a project page
  cannot own the domain root. Re-enable it with a custom domain.
- OG image generation is disabled until it is implemented and `NUXT_APP_SECRET` is set.
- `nuxt-schema-org` emits `WebSite` / `WebPage` JSON-LD automatically.

## 7. Performance

### Current measurements

| Asset | Current |
| --- | --- |
| Client JS (gzip) | ~150.5 KB |
| CSS | ~25 KB |
| Project images | 40 KB + 42 KB WebP |
| Fonts (all emitted subsets) | ~127 KB |
| Initial page weight | Well under 1 MB |

### Techniques

- Static generation with `nuxt generate`; no server runtime.
- No Vuetify, MDI font, SCSS or client-side data fetching.
- Native `<img>` with explicit width/height and `loading="lazy"` for project screenshots.
- Pre-optimized 1280 px WebP assets; no runtime image transformations.
- `@nuxt/fonts` with latin/latin-ext subsets and a single preloaded face per family.
- `NuxtLink` prefetching kept on; route-level code splitting by Nuxt.
- Third-party scripts: none yet. Analytics should stay cookieless and lightweight.

## 8. Accessibility

Target: **WCAG 2.2 AA**.

- Skip link to `#main-content`.
- Semantic `header`, `nav`, `main`, `footer`; one `h1` per page.
- Visible focus ring on every interactive element.
- Native `<dialog>` handles focus trapping, Escape and focus return.
- `aria-expanded`, `aria-controls` and `aria-haspopup` on the mobile menu trigger.
- `aria-current="location"` on the active section link.
- Icon-only/decorative elements are `aria-hidden`; controls have accessible names.
- Contrast: body text and metadata use `mist` or brighter on the dark background. The blue
  accent is used for state and large emphasis.
- Pointer targets are at least 24×24 CSS px; primary actions are larger.
- Reduced motion is respected; no autoplay, parallax or scroll-jacking.
- Images have meaningful alt text; project links wrap descriptive images.
- Tested at 390 px and 1440 px; 200% zoom and forced colors should be checked before launch.
- Axe runs in `tests/e2e/accessibility.spec.ts`; the page has no detected violations after
  excluding the development-only Nuxt DevTools overlay.

## 9. Analytics

Not implemented yet. Recommended: a cookieless tool (Cloudflare Web Analytics, Plausible or
Umami). Track page views plus CV downloads, project link clicks, contact clicks and language
switches. Avoid personal data and query strings with emails.

## 10. Testing and quality gates

| Layer | Tool | Current coverage |
| --- | --- | --- |
| Format | Prettier | All source files |
| Lint | ESLint + `@nuxt/eslint` | Vue, TypeScript and config |
| Types | `nuxt typecheck` | Components, data and props |
| Unit | Vitest | EN/PT content parity |
| E2E | Playwright | Hero/work render, mobile dialog focus return |
| A11y | `@axe-core/playwright` | Home page, devtools overlay excluded |
| Build | `nuxt generate` | Static output with base URL |

CI runs format check, lint, typecheck, unit tests and static generation. Playwright and Axe
are available locally and can be added to CI when the e2e suite grows.

## 11. Architecture decisions

- Static output is the contract; every feature must work with `nuxt generate`.
- Content is typed data, not layout. Components receive props and compose sections.
- Base URL is environment-driven. Images use `useRuntimeConfig().app.baseURL`; links use
  `NuxtLink` or explicit base-aware paths.
- One source of truth: `app/data/portfolio.ts`.
- Dark-only first pass; light theme, project detail pages, analytics and OG images are future
  work.
- Accessibility and performance are release criteria, not post-launch cleanup.
