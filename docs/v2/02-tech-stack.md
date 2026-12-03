# 02 — Tech stack

## 1. Current state

| Item | Today | Problem |
| --- | --- | --- |
| Nuxt | `^3.21.2` | Nuxt 3 reached end of life on 2026-07-31. No security patches. |
| Vue | `^3.5.32` | Fine, but tied to the old Nuxt version. |
| UI | `@invictus.codes/nuxt-vuetify` + `@mdi/font` | Heavy component library and a full icon font for a small portfolio. |
| Styling | Tailwind 3 + hand-written SCSS | Two systems doing the same job; duplicated tokens and maintenance. |
| Motion | `@vueuse/motion` | Works, but the ecosystem has moved on; check bundle impact. |
| i18n | `@nuxtjs/i18n` with `strategy: 'no_prefix'` | Both languages share URLs; weak SEO and sharing. |
| Content | JSON in `db/` with translated fields inline | Hard to author long-form content; no schema. |
| Deploy | `gh-pages` npm package pushing `.output/public` | Manual, local build, extra branch, no CI log or checks. |
| Node | `>=25` | Already EOL. |
| CI | None | No lint, typecheck, build or link checks before publishing. |

The current code is still useful as a **content source** and a record of what worked.
It is not a good base to port component-by-component.

> **Confirmed in v2:** no SCSS, no Bootstrap and no Vuetify. Styling is Tailwind CSS 4 plus
> semantic CSS variables; accessible behavior comes from Reka UI primitives.

## 2. Framework decision: Nuxt vs. Vue vs. Astro

First, a clarification: **Nuxt is not an alternative to Vue — it is a framework built on top
of Vue.** Choosing Nuxt 4 still means writing Vue 3.5 components. The real choice is whether
to use Nuxt’s conventions (file-based routing, SSG, modules) or a plain Vue + Vite setup where
you assemble those pieces yourself. Astro is the genuinely different option.

### Comparison

| Criterion | Nuxt 4 | Vue 3 + Vite | Astro |
| --- | --- | --- | --- |
| Static generation | Built in (`nuxt generate`) | Needs `vite-ssg` or custom prerender | Built in |
| Routing | File-based | `vue-router` manually | File-based |
| SEO / head management | Unhead built in, `useSeoMeta` | Add Unhead or manual | Built in |
| i18n | `@nuxtjs/i18n` (routing, `hreflang`, detection) | `vue-i18n` + manual routing | `astro-i18n` or manual |
| Images / fonts | `@nuxt/image`, `@nuxt/fonts` | Manual tooling | Built-in image, manual fonts |
| JavaScript shipped | Vue + Nuxt runtime | Smallest possible | Near-zero by default |
| Learning curve | Low (current stack) | Low–medium | Medium–high |
| Migration effort from today | Lowest | Medium (rebuild framework features) | High (new ecosystem) |
| Best fit | App-like site, i18n, case studies, future blog | One-page site, minimal dependencies | Content-heavy blog/docs, minimal JS |
| Main risk | Module churn, Nuxt 5 transition | Rebuilding a mini-framework | New mental model and tooling |

### Recommendation: **Nuxt 4.7**

**Confirmed on 2026-12-03:** Nuxt 4.7, Tailwind CSS 4 and Reka UI. No SCSS, Bootstrap or
Vuetify.

Nuxt is still the right choice for this project because:

1. **The current code is already Nuxt.** The rewrite is a redesign, not a framework
   migration plus a redesign. Keeping Nuxt removes one variable from a large change.
2. **Static generation is exactly what a portfolio needs.** `nuxt generate` pre-renders real
   HTML for every route, so SEO and first paint are good without running a server.
3. **The modules cover the hard parts.** i18n routing, sitemap, robots, OG images, image
   optimization, fonts and structured data are first-party or well-maintained modules.
4. **Case studies and a future blog fit.** File-based routing and content collections scale
   from a single page to a content site.
5. **The modern stack is still Vue.** Nuxt 4.7 runs Vue 3.5 and Vite 8. “Modern” does not
   require leaving Nuxt; it requires leaving Nuxt 3 and Vuetify.

### Why not plain Vue 3 + Vite?

Plain Vue is a good choice **only if v2 is a single landing page forever**:

- No project detail pages, no blog, no per-page SEO beyond one page.
- You are happy to wire `vue-router`, `vue-i18n`, Unhead, prerendering, sitemap, image
  optimization and font subsetting yourself.
- You want the smallest possible dependency tree and will keep it small.

By the time you add those features, you have rebuilt a smaller, less-tested version of Nuxt.
For a portfolio that should be easy to update for years, the framework is worth it.

### Why not Astro?

Astro is excellent for content-heavy static sites and would produce the least JavaScript.
It can even use Vue components for interactive islands. But:

- It is a different mental model and a larger rewrite.
- The current codebase and your experience are Nuxt/Vue.
- The benefit (near-zero JS) matters most for a blog or docs site, not a portfolio with a
  handful of interactive elements.
- Nuxt’s static output is already small if Vuetify and the icon font are removed.

Keep Astro as a future option if the site becomes mostly writing.

### Why not wait for Nuxt 5?

As of 2026-12-02, Nuxt 5 is **not released**. The roadmap estimates Q4 2026, but there is no
stable alpha/beta/RC on npm, and Nitro v3 (its server engine) is still a release candidate.
Nuxt 4.7 is the current stable line and is supported for at least six months after Nuxt 5
ships (earliest around May 2027). Starting on Nuxt 4.7 is the low-risk path.

Do **not** enable `future.compatibilityVersion: 5` at the start. Evaluate it after Nuxt 5
and the modules used here are stable.

## 3. Proposed stack

Versions are the latest stable checked on 2026-12-02. Pin major versions in `package.json`
and update deliberately.

| Layer | Choice | Version | Purpose |
| --- | --- | --- | --- |
| Runtime | Node.js 26 LTS | 26.x | Active LTS until April 2029. |
| Framework | Nuxt | 4.7.x | SSG, routing, auto-imports, Nitro build. |
| UI | Vue | 3.5.x | Component model. |
| Language | TypeScript | 5.9.x (7.x not yet compatible with vue-tsc/ESLint) | Type safety across data and components. |
| Bundler | Vite | 8.x (bundled by Nuxt 4.5+) | Dev server and build. |
| Styling | Tailwind CSS | 4.3.x via `@tailwindcss/vite` | Utility-first CSS with CSS-first config; no SCSS, Bootstrap or Vuetify. |
| Design tokens | CSS custom properties | — | Semantic colors, spacing, type scale; dark/light themes. |
| Components | Reka UI | 2.12.x | Headless, accessible primitives (dialog, dropdown, tabs). |
| Icons | `@nuxt/icon` + local Iconify collections | 2.6.x | On-demand SVG icons; no icon font. |
| i18n | `@nuxtjs/i18n` | 10.8.x | Localized routes, `hreflang`, language detection. |
| SEO | `@nuxtjs/seo` | 6.1.x | Sitemap, robots, OG images, schema.org, link checker. |
| Images | Native `<img>` + pre-optimized WebP | — | ~40 KB per project image, width/height set, lazy loaded. |
| Fonts | `@nuxt/fonts` | 1.2.x | Self-hosted, subset fonts with no layout shift. |
| Motion | CSS animations + IntersectionObserver | — | Subtle reveals and hover states; add `motion-v` only if orchestrated sequences become necessary. |
| Content (optional) | `@nuxt/content` | 3.17.x | Markdown/MDC case studies and future blog. |
| Analytics | Cloudflare Web Analytics / Plausible / Umami | — | Cookieless, lightweight. GA4 via `nuxt-gtag` 5.1.x only if required. |
| Tests | Vitest + `@nuxt/test-utils` | 5.1.x / 4.4.x | Unit and component tests. |
| E2E | Playwright | 1.65.x | Smoke tests on key flows. |
| Lint / format | ESLint 10 + `@nuxt/eslint` + Prettier | 10.16 / 1.17 / 3.10 | Consistent code, catches Vue/Nuxt mistakes. |
| Package manager | pnpm (or npm) | 12.x | Fast, strict installs. Keep one lockfile. |
| CI/CD | GitHub Actions | — | Build, checks and Pages deployment. |

### Component library: Reka UI vs. Nuxt UI

Both are reasonable; they serve different goals.

- **Reka UI (recommended).** Headless primitives only. You own the visual design, which is
  the point of a portfolio. Smaller surface area, no opinionated theme to fight.
- **Nuxt UI 4.13 (alternative).** Batteries-included components, Tailwind 4 based, fast to
  build. It is excellent for dashboards and products, but it gives the site a recognizable
  “Nuxt UI look” unless heavily themed.

If speed matters more than a unique visual identity, choose Nuxt UI. Do not mix both.

### Icons

Do not carry `@mdi/font`. A full icon font is hundreds of kilobytes for a dozen icons.
Use `@nuxt/icon` with a local collection (for example Lucide, Phosphor or Simple Icons for
brand marks) and bundle only the icons actually used. Icon-only buttons still need an
accessible name.

## 4. Suggested project structure (Nuxt 4)

Nuxt 4 uses `app/` as the application source directory by default.

```text
app/
  app.vue
  error.vue
  assets/
    css/main.css
  components/
    ui/            # Button, Badge, Card, SectionHeader, ...
    site/          # Navbar, Footer, ThemeToggle, LanguageSwitcher
    sections/      # Hero, SelectedWork, AboutPreview, Stack, Contact
  composables/
  data/
    site.ts
    projects.ts    # only if not using @nuxt/content
    experience.ts
    stack.ts
  layouts/
    default.vue
  pages/
    index.vue
    about.vue
    projects/
      index.vue
      [slug].vue
  utils/
content/           # optional: projects/en/*.md, projects/pt/*.md
i18n/
  locales/
    en.json
    pt.json
public/
  images/
  favicon.svg
  CNAME            # only with a custom domain
nuxt.config.ts
```

Notes:

- `server/` can be removed; the site is fully static.
- `db/` is replaced by `app/data/` or `content/`.
- `lang/` moves to `i18n/locales/`.
- `assets/scss/` is replaced by `assets/css/main.css` plus Tailwind and CSS variables.
- `dist/`, `.nojekyll` and the `buildAssetsDir: 'assets'` workaround are no longer needed
  once deployment uses the Actions artifact pipeline. See [03-deployment.md](./03-deployment.md).

## 5. Migration map

| Current | v2 | Action |
| --- | --- | --- |
| `db/projects.json` | `content/projects/*.md` or `app/data/projects.ts` | Rewrite as typed content; add case-study fields. |
| `db/jobs.json` | `app/data/experience.ts` | Add impact highlights and periods. |
| `db/stack.json` | `app/data/stack.ts` | Keep canonical names, icons and categories. |
| `lang/en.json`, `lang/pt.json` | `i18n/locales/*.json` | Reorganize by page/section; remove duplicated content. |
| `components/*.vue` | `app/components/**` | Rebuild against the new design system; do not port Vuetify markup. |
| `pages/index.vue` | `app/pages/index.vue` + new routes | Split sections into components; add work/about pages. |
| `assets/scss/*` | `app/assets/css/main.css` + tokens | Replace SCSS with Tailwind utilities and CSS variables. |
| `nuxt.config.ts` | New `nuxt.config.ts` | New modules, base URL from env, i18n prefix strategy. |
| `package.json` | New dependencies | Remove Vuetify, MDI font, `gh-pages`, `sass`; add the stack above. |
| `.nojekyll`, `dist/` | Delete | Not needed with Actions deployment. |
| `server/tsconfig.json` | Delete | No server routes. |

## 6. Technical conventions

- **TypeScript strict mode.** Define interfaces for `Project`, `Experience`, `StackItem`
  and `SiteConfig`. Avoid `any`.
- **No client-side fetching for static content.** Import data or query content at build
  time. The browser should not download JSON that could have been pre-rendered.
- **One styling system.** Tailwind utilities plus CSS variables for tokens. Use component
  classes only for repeated patterns (`btn`, `card`), defined with `@utility` or `@layer`.
- **No raw hex values in components.** Use semantic tokens (`bg-surface`, `text-muted`,
  `border-subtle`, `text-accent`).
- **No `v-html` for authored content.** Use `ContentRenderer` for Markdown, or sanitize
  explicitly if raw HTML is unavoidable.
- **Base URL awareness.** Use `NuxtLink` and `withBase()` (or
  `useRuntimeConfig().app.baseURL` for image sources); never hardcode `/portfolio/...` in
  components.
- **Image policy.** AVIF/WebP, explicit width/height, `sizes`, lazy-load below the fold,
  `fetchpriority="high"` only for the hero image.
- **Dependency policy.** Prefer official Nuxt modules; check bundle impact before adding a
  library; remove unused dependencies; update monthly with Dependabot/Renovate.
- **Accessibility is part of the definition of done**, not a final pass.

## 7. Installed scaffold (2026-12-03)

The foundation on `v2` is installed and verified with `npm run generate`:

| Package | Installed |
| --- | --- |
| Node.js / npm | 26.4.0 / 11.17.0 (pnpm and corepack were unavailable, so npm is used) |
| Nuxt | 4.7.1 (Nitro 2.14.0, Vite 8.4.1) |
| Vue / Vue Router | 3.5.47 / 5.6.1 |
| TypeScript / vue-tsc | 5.9.3 / 3.3.14 |
| Tailwind CSS / `@tailwindcss/vite` | 4.3.5 / 4.3.5 |
| Reka UI | 2.12.0 |
| `@nuxtjs/i18n` | 10.8.0 |
| `@nuxtjs/seo` | 6.1.0 |
| `@nuxt/fonts` / `@nuxt/icon` | 1.2.2 / 2.6.4 |
| Images | Pre-optimized WebP, ~40 KB per project image |
| Motion | CSS reveals and transitions; `motion-v` deferred |
| ESLint / Prettier | 10.16.0 / 3.10.2 |
| Vitest / `@nuxt/test-utils` | 5.1.2 / 4.4.0 |
| Playwright / `@axe-core/playwright` | 1.65.2 / 4.14.1 (Chromium installed locally) |

TypeScript 7.0.2 was tried first, but `vue-tsc` 3.3.14 and the ESLint TypeScript parser fail
on it, so the project pins 5.9.3. Revisit when those tools support TS 7.

Configuration notes:

- `@nuxtjs/seo` brings `nuxt-ai-ready` and `nuxt-skew-protection`; both are disabled because
  a portfolio does not need AI negotiation or a service worker.
- The first pass is dark-only. `@nuxtjs/color-mode` and `motion-v` were removed until a light
  theme or orchestrated motion is actually needed.
- OG image generation is disabled until it is implemented and `NUXT_APP_SECRET` is set.
- `robots.robotsTxt` is disabled while the site is served from `/portfolio/`; enable it with
  a custom domain.
- `sitemap.exclude` and `nitro.prerender.ignore` prevent the deployment base URL from being
  listed as a duplicate page.
- `npm audit` reports transitive build-tool advisories (not runtime code); track them with
  Dependabot and revisit when Nuxt/Nitro update their pins.
- Client entry JS is ~150.5 KB gzip (target 150 KB) after adding the full page and native
  mobile dialog; run `npm run analyze` before adding more client-side code. Project images
  are ~40 KB WebP each; font files total ~127 KB across both latin subsets, and the browser
  only loads the faces it needs.
- `tests/e2e/accessibility.spec.ts` runs Axe against the dev server and removes the Nuxt
  DevTools overlay before auditing. The page has no detectable violations in desktop, mobile
  or PT.

## 8. Risks and mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Nuxt 3 on `main` is EOL during the rewrite | Security exposure | Keep `main` unchanged but minimize new work there; optionally backport security patches if the rewrite slips. |
| Module incompatibility with Nuxt 5 | Future upgrade work | Stay on stable Nuxt 4.7; avoid experimental flags; track module support. |
| Scope creep (blog, CMS, forms) | Delays launch | MVP list is explicit; park extras in v2.x. |
| Translation drift | Broken/incomplete PT site | Single source keys, parity check in CI, review before launch. |
| Heavy images | Slow LCP, GitHub Pages size | Image budget, pre-optimized WebP, consistent compression. |
| Too much motion | Distracting, accessibility issues | Motion tokens, reduced-motion support, no scroll-jacking. |
| Another framework rewrite later | Wasted effort | Nuxt 4 has a clear upgrade path and a static output that can move to any host. |
