# 06 — Decision log

Use this file to record what was chosen and why. Status values: **Proposed**, **Accepted**,
**Rejected**, **Deferred**. Update the date and notes when a decision is confirmed.

## Summary of recommendations

| ID | Decision | Recommendation | Status |
| --- | --- | --- | --- |
| D1 | Framework | Nuxt 4.7 + Vue 3.5 | Accepted |
| D2 | Rendering | Static generation (`nuxt generate`) | Accepted |
| D3 | Hosting | GitHub Pages via GitHub Actions | Accepted |
| D4 | Domain | Custom domain (recommended) | Proposed |
| D5 | MVP scope | Home + projects + case studies + about | Proposed |
| D6 | Design direction | Dark editorial / atmospheric | Accepted |
| D7 | Styling and components | Tailwind 4 + Reka UI; no SCSS/Bootstrap/Vuetify | Accepted |
| D8 | Content model | Static typed content in `app/data/portfolio.ts` | Accepted |
| D9 | i18n | `prefix_except_default` (EN `/`, PT `/pt`) | Accepted |
| D10 | Analytics | Cookieless (Cloudflare/Plausible/Umami) | Proposed |
| D11 | Package manager | pnpm (npm acceptable) | Accepted |
| D12 | Launch strategy | Tag v1, replace `main`'s tree with `v2`, retire `gh-pages` | Proposed |
| D13 | Branch model | Orphan `v2` branch with only the planning docs | Accepted |

## D1 — Framework

**Question:** Continue with Nuxt, use plain Vue 3 + Vite, or switch to Astro?

**Options**

1. **Nuxt 4.7** — SSG, routing, i18n, SEO, images, fonts; lowest migration risk.
2. **Vue 3 + Vite** — smallest runtime, but you rebuild routing, prerendering, SEO and i18n.
3. **Astro** — best raw static performance, but a new ecosystem and a larger rewrite.

**Recommendation:** Nuxt 4.7. The site is already Nuxt, needs i18n and multiple pages, and
will benefit from the module ecosystem. Plain Vue only makes sense if v2 is a single page
forever. Astro only makes sense if the site becomes mostly writing.

**Status:** Accepted · 2026-12-03
**Decision / date / notes:** Nuxt 4.7 confirmed. No plain Vue or Astro.

---

## D2 — Rendering model

**Question:** SSG, SPA, or SSR?

**Options**

1. **SSG** (`ssr: true`, `nuxt generate`) — real HTML, fast first paint, static hosting.
2. **SPA** (`ssr: false`) — simpler for highly dynamic apps, but weak SEO and slower first
   paint. Not appropriate for a portfolio.
3. **SSR** — requires a Node server; unnecessary for this content.

**Recommendation:** SSG. Every route must work with `nuxt generate`.

**Status:** Accepted · 2026-12-03
**Decision / date / notes:** Static generation implemented and verified with
`NUXT_APP_BASE_URL=/portfolio/`.

---

## D3 — Hosting

**Question:** Keep GitHub Pages, move to Cloudflare Pages, or use Vercel/Netlify?

**Options**

1. **GitHub Pages + GitHub Actions** — free, GitHub-native, official artifact deploy.
2. **Cloudflare Pages** — PR previews, unlimited static bandwidth, custom headers/redirects.
3. **Vercel / Netlify** — great DX, but overkill for a static portfolio.

**Recommendation:** GitHub Pages for production, deployed with the official Actions
pipeline. Add Cloudflare Pages only as a preview host or if custom headers/redirects become
necessary. See [03-deployment.md](./03-deployment.md).

**Status:** Accepted · 2026-12-03
**Decision / date / notes:** CI and Pages deployment workflows added. Production cutover is
still pending the launch step.

---

## D4 — Domain

**Question:** Keep `williammeier.github.io/portfolio` or use a custom domain?

**Options**

1. **Custom domain** (e.g. `williammeier.dev`) — root URL, portable, more professional.
2. **Repository URL** — zero cost, but the `/portfolio` base path is permanent and the site
   is tied to GitHub Pages.

**Recommendation:** custom domain if the cost and DNS work are acceptable. Otherwise keep
the repository URL and make every internal link base-URL aware so a future migration is
cheap.

**Status:** Proposed
**Decision / date / notes:**

---

## D5 — MVP scope

**Question:** What ships in v2.0?

**Options**

1. **Focused portfolio** — home, projects index, 3–6 case studies, about, contact, 404.
2. **Single page** — redesign only the current one-page layout.
3. **Content site** — add a blog, notes and RSS.

**Recommendation:** option 1. It provides enough depth to demonstrate work without turning
the rewrite into a content platform. Blog and extras are v2.x.

**Status:** Proposed
**Decision / date / notes:** Home page is implemented. Project detail pages and a dedicated
about page are still pending.

---

## D6 — Design direction

**Question:** What should the new visual identity be?

**Decision:** Dark editorial / atmospheric — deep navy, ice-white high-contrast serif, thin
rules, a mint signal, generous space and a subtle grid/orbit atmosphere. The first pass is
dark-only; a light theme is deferred.

**Why:** It gives the portfolio a distinctive, authored feel, lets the project screenshots
carry the visual weight, and reads clearly in both English and Portuguese.

**Status:** Accepted · 2026-12-03
**Decision / date / notes:** Implemented in `app/assets/css/main.css` and the site components.

---

## D7 — Styling and components

**Question:** Which CSS and component approach?

**Options**

1. **Tailwind 4 + Reka UI** — one system, headless primitives, custom design, smaller bundle.
2. **Nuxt UI 4** — batteries included, faster to build, more opinionated look.
3. **Custom CSS/SCSS + no library** — maximum control, more maintenance.

**Recommendation:** option 1. Do not carry Vuetify, `@mdi/font` or the SCSS/Tailwind
duplication into v2. If speed becomes more important than a unique identity, switch to
Nuxt UI before building many components, not halfway through.

**Status:** Accepted · 2026-12-03
**Decision / date / notes:** Tailwind CSS 4 + Reka UI confirmed. No SCSS, Bootstrap, Vuetify
or MDI icon font.

---

## D8 — Content model

**Question:** Typed TypeScript data or `@nuxt/content`?

**Options**

1. **Typed data** — simple, fast, no extra module; ideal for short project descriptions.
2. **`@nuxt/content`** — Markdown/MDC, schema, ideal for long case studies and a future blog.

**Recommendation:** static typed content in `app/data/portfolio.ts`. The user wants the content
hardcoded rather than split across JSON data files. Switch to `@nuxt/content` only if
long-form case studies or a blog become necessary.

**Status:** Accepted · 2026-12-03
**Decision / date / notes:** English and Portuguese content live together in
`app/data/portfolio.ts`; no JSON data files.

---

## D9 — i18n strategy

**Question:** Keep `no_prefix` or localize URLs?

**Options**

1. **`prefix_except_default`** — EN at `/`, PT at `/pt`; better SEO and shareable links.
2. **`no_prefix`** — current behavior; both languages share URLs; weaker SEO.
3. **Separate domains/subdomains** — overkill for a portfolio.

**Recommendation:** option 1. English URLs remain the same; Portuguese moves under `/pt`.
Add `hreflang` and canonical tags. If old PT URLs were shared, add a client-side redirect or
a notice rather than keeping `no_prefix` forever.

**Status:** Accepted · 2026-12-03
**Decision / date / notes:** `prefix_except_default` implemented; EN at `/`, PT at `/pt`.
Content is selected from the static portfolio object.

---

## D10 — Analytics

**Question:** Keep GA4 or switch to a privacy-friendly tool?

**Options**

1. **Cloudflare Web Analytics / Plausible / Umami** — cookieless, lightweight, no banner in
   most cases.
2. **GA4** — familiar and powerful, but heavier and consent-sensitive.
3. **No analytics** — simplest, but no signal on what is used.

**Recommendation:** option 1. Track page views and a few meaningful events. If GA4 is
required, use `nuxt-gtag` + Consent Mode v2 instead of the current inline snippet.

**Status:** Proposed
**Decision / date / notes:**

---

## D11 — Package manager

**Question:** npm or pnpm?

**Options**

1. **pnpm** — faster, strict dependency resolution, smaller disk usage.
2. **npm** — already in the repo; zero migration.

**Recommendation:** pnpm for the new app, or npm if you prefer zero friction. Commit exactly
one lockfile and use it in CI. Do not mix `package-lock.json` and `pnpm-lock.yaml`.

**Status:** Accepted · 2026-12-03
**Decision / date / notes:** npm used because pnpm/corepack were not available on the machine.
One `package-lock.json` is committed.

---

## D12 — Launch strategy

**Question:** How does v2 replace v1?

**Options**

1. **Tag v1, replace `main`'s tree with `v2`, deploy, retire `gh-pages`** — preserves
   `main`'s history and gives one release commit.
2. **Force-push `v2` over `main`** — loses history and rollback.
3. **Deploy v2 to a subpath first** — complicated and not representative.

**Recommendation:** option 1. Because `v2` is an orphan branch, do not use a normal PR
merge; replace `main`'s tree in one commit. See
[03-deployment.md](./03-deployment.md#7-release-and-rollback-plan) and
[05-roadmap.md](./05-roadmap.md).

**Status:** Proposed
**Decision / date / notes:**

---

## D13 — Branch model

**Question:** Should `v2` continue from `main` or start clean?

**Options**

1. **Orphan branch with only the docs** — truly clean start; at launch, replace `main`'s tree.
2. **Branch from `main` with old files deleted** — clean tree but shared history; easier PR.
3. **Branch from `main` as-is** — carries v1 code and turns the rewrite into a migration.

**Recommendation:** option 1. `main` keeps v1 and its history; `v2` starts with `docs/v2`
only. At launch, create a release commit on `main` that replaces its tree with `v2`'s tree.
See [03-deployment.md](./03-deployment.md#7-release-and-rollback-plan).

**Status:** Accepted · 2026-12-03
**Decision / date / notes:** `v2` was recreated as an orphan branch containing only
`docs/v2` and a minimal `.gitignore`. The previous `v2` branch (based on `main`) was deleted.

---

## Reversible vs. expensive decisions

| Easy to change later | Expensive to change later |
| --- | --- |
| Component variants and visual polish | Framework (Nuxt vs. Vue vs. Astro) |
| Motion details | Rendering model (SSG vs. SSR) |
| Section order and copy | i18n URL strategy (after launch) |
| Card layout | Custom domain (after launch, needs redirects) |
| Analytics provider | Content model (after many case studies exist) |

Spend the decision time on the right column. The left column can be iterated after launch.

## Open questions

- [ ] Employment-focused or freelance/client-focused hero?
- [ ] Which projects make the launch cut?
- [ ] Custom domain: yes/no, and which one?
- [ ] Is WhatsApp appropriate for the professional audience?
- [ ] Full PT translation or a shorter localized version?
- [ ] Is a blog planned within six months? This changes the content-model decision.
- [ ] Is a contact form required, or are email/LinkedIn enough?
- [ ] Who reviews the Portuguese copy?
