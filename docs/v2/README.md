# Portfolio v2 — Planning

> Status: **Phase 2–4 first pass implemented** · Branch: `v2` · Started: 2026-12-02
> Current production: <https://williammeier.github.io/portfolio> (Nuxt 3 + `gh-pages`)

This folder is the decision and execution plan for the next version of the portfolio.
The foundation and a complete one-page portfolio are implemented on `v2`: Nuxt 4.7,
Tailwind CSS 4, a dark editorial design, static EN/PT content, the mobile menu, SEO metadata
and accessibility tests. `main` still serves the v1 site.

## TL;DR

| Area | Proposed decision | Why |
| --- | --- | --- |
| Framework | **Nuxt 4.7 + Vue 3.5**, static generation | Nuxt is a framework on top of Vue, so you still write Vue. It keeps the current mental model and adds SSG, routing, i18n, SEO, images and fonts. Nuxt 3 is already EOL. |
| Rendering | **SSG** (`ssr: true` + `nuxt generate`) | Fast first paint, real HTML for SEO, no server to maintain. |
| Styling | **Tailwind CSS 4 + design tokens + Reka UI** | One styling system. No SCSS, Bootstrap or Vuetify. Headless primitives keep the design unique. |
| Content | **Typed data for the MVP**, `@nuxt/content` if case studies need Markdown | Avoid over-engineering early; keep the door open for long-form case studies and a blog. |
| i18n | **`prefix_except_default`**: EN at `/`, PT at `/pt` | Better SEO than the current `no_prefix` strategy; English URLs do not change. |
| Hosting | **GitHub Pages deployed by GitHub Actions** (artifact pipeline) | Official, reproducible, no `gh-pages` branch, no 10-builds/hour limit. |
| Domain | **Custom domain recommended** | Removes the `/portfolio` base path and makes the site portable. Optional. |
| Runtime | **Node.js 26 LTS**, npm or pnpm | Node 26 is Active LTS until April 2029. Current `>=25` is already EOL. |
| Launch | Tag `v1.0.0`, replace `main`'s tree with `v2`, retire `gh-pages` | Safe rollback and a clean cutover from an orphan branch. |

## Plan documents

| File | Contents |
| --- | --- |
| [01-product-and-scope.md](./01-product-and-scope.md) | Goals, audience, information architecture, MVP scope, content inventory |
| [02-tech-stack.md](./02-tech-stack.md) | Nuxt vs. Vue vs. Astro, recommended stack, versions, migration map |
| [03-deployment.md](./03-deployment.md) | Modern GitHub Pages deployment, custom domain, previews, rollback |
| [04-architecture-and-design.md](./04-architecture-and-design.md) | Design system, content model, i18n, SEO, performance, accessibility |
| [05-roadmap.md](./05-roadmap.md) | Phased tasks, estimates, launch checklist, definition of done |
| [06-decisions.md](./06-decisions.md) | Decision log with options, recommendations and status |

## Branch and release strategy

`v2` is an **orphan branch**: it has no shared history with `main` and starts with only the
planning docs. The v1 application stays on `main` and remains the live site during the
rewrite.

```text
main ─────────────────────────────────────────────────────────► production (v1)
                                                                    ▲
v2 (orphan: docs only → new app) ────── release commit ────────────┘
```

- `v2` is the clean starting point for the new project. Short-lived branches merge into `v2`.
- The deploy workflow only runs on `main`, so pushing `v2` never replaces the live site.
- Before the final release, tag the current `main` as `v1.0.0` for rollback.
- At launch, create a commit on `main` that replaces its tree with `v2`'s tree. The histories
  are unrelated, so this is simpler and safer than forcing a merge. It preserves `main`'s
  history and creates one reviewable release commit.
- After launch and a short stability window, delete the `gh-pages` branch and remove the
  `gh-pages` package and `deploy` script.
- Keep `v2` around for a few weeks after launch, then delete it.

## What v2 is (and is not)

**In scope for the first release**

- New visual direction and design system.
- Rebuilt home page with stronger storytelling.
- Project index and individual case-study pages.
- About/CV section and contact links.
- English and Portuguese, with proper localized URLs.
- Dark and light mode, responsive layout, reduced-motion support.
- SEO fundamentals: metadata, Open Graph, sitemap, robots, structured data.
- Performance and accessibility budgets.
- CI/CD with GitHub Actions and GitHub Pages.
- Analytics with a privacy-friendly default.

**Out of scope for the first release**

- CMS or admin dashboard.
- Blog (unless content is already written; keep it as a later phase).
- User accounts, comments, newsletter backend.
- Contact form backend (use `mailto:` or a small third-party form service if needed).
- Native mobile app, PWA, offline mode.
- Full redesign of every old page; old content is migrated, not preserved pixel-for-pixel.

## Decisions to confirm before implementation

These are tracked in detail in [06-decisions.md](./06-decisions.md).

**Confirmed on 2026-12-03:** Nuxt 4.7, Tailwind CSS 4 + Reka UI, and no SCSS, Bootstrap or
Vuetify in v2.

Recommended defaults for the remaining choices:

1. **Framework:** Nuxt 4.7, not plain Vue or Astro.
2. **Hosting:** GitHub Pages + Actions for production; Cloudflare Pages only if live PR
   previews are worth the extra platform.
3. **Domain:** buy/use a custom domain (e.g. `williammeier.dev`) and serve the site at the
   root. Fallback: keep `williammeier.github.io/portfolio`.
4. **Scope:** home + project case studies + about/contact. No blog in the first release.
5. **Design:** light-first editorial/technical direction with the existing teal as accent;
   dark mode supported. Alternatives: dark-first technical, minimal gallery.
6. **Content model:** typed TypeScript data for the MVP; switch to `@nuxt/content` if case
   studies become long-form Markdown.
7. **Analytics:** cookieless (Cloudflare Web Analytics, Plausible or Umami). Keep GA4 only
   if there is a concrete reason, and then use Consent Mode v2.
8. **Package manager:** pnpm preferred for speed; npm is used because pnpm/corepack were not
   available on the machine. Do not keep both lockfiles.

## Next action

Review the first pass of the new home page. Then:

1. Refine the design and copy based on your feedback.
2. Add project detail pages / case studies (Phase 4 in [05-roadmap.md](./05-roadmap.md)).
3. Decide on the custom domain (D4) and analytics (D10).
4. Add a light theme only if the dark direction is locked first.
