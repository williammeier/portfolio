# 05 — Roadmap

Estimates assume a solo developer working part-time. They are indicative, not commitments.
The order matters more than the dates: each phase should leave the branch in a usable state.

## Guiding rules

1. **Content before code.** The design is only as good as the stories it presents.
2. **Ship the MVP.** Blog, CMS, contact forms and experimental pages are v2.x.
3. **Keep `main` deployable.** The rewrite happens on `v2`; production stays on v1 until the
   final release.
4. **No big-bang QA.** Review each phase on a phone and with a keyboard before moving on.
5. **Budgets are gates.** Performance and accessibility are checked throughout, not at the
   end.

## Phase 0 — Decisions and content (2–3 days)

### Tasks

- [ ] Confirm the decisions in [06-decisions.md](./06-decisions.md): framework, hosting,
      domain, scope, design direction, content model, analytics, package manager.
- [ ] Choose the design direction and collect 5–8 private visual notes outside this repo.
- [ ] Answer the product questions in [01-product-and-scope.md](./01-product-and-scope.md).
- [ ] Select the 3–6 projects for launch.
- [ ] Write the English copy: hero, about, project summaries, case-study outlines.
- [ ] Translate to Portuguese (or schedule the translation).
- [ ] Gather and compress images; decide on the hero visual.
- [ ] Update the CV PDF.
- [ ] Check domain availability and DNS access (if going custom).

### Exit criteria

- Decisions signed off.
- Content outline and assets exist for every MVP page.
- No “we’ll write the copy later” blockers.

## Phase 1 — Foundation (2–3 days)

### Tasks

- [ ] Scaffold Nuxt 4.7 on `v2`. The branch starts with only the planning docs, so this is a
      clean install rather than a migration of the v1 app.
- [ ] Set Node 26 (`.nvmrc` / `engines`), choose npm or pnpm, commit one lockfile.
- [ ] Configure TypeScript strict mode.
- [ ] Install Tailwind CSS 4 via `@tailwindcss/vite`; remove SCSS and Vuetify.
- [ ] Add ESLint 10 + `@nuxt/eslint` + Prettier.
- [ ] Add `app/` structure, base CSS, fonts and tokens.
- [ ] Add `.github/workflows/ci.yml` (lint, typecheck, test, generate).
- [ ] Add `.github/workflows/deploy.yml` (triggers on `main` only).
- [ ] Confirm `npm run dev`, `npm run generate` and `npm run preview` work.
- [ ] Update `.gitignore`; remove `dist/`, `.nojekyll`, `buildAssetsDir` workaround.

### Exit criteria

- A blank page builds and deploys via CI on `main` (or is ready to).
- `v2` CI is green.
- No Nuxt 3, Vuetify, MDI font or `gh-pages` dependency remains.

## Phase 2 — Design system and shell (3–5 days)

### Tasks

- [ ] Implement color, type, spacing, radius and motion tokens.
- [ ] Implement light/dark themes with `@nuxtjs/color-mode` (system default).
- [ ] Build UI primitives: Button, Link, Badge, Card, SectionHeader, IconButton.
- [ ] Build Navbar (desktop + mobile), Footer, SkipLink.
- [ ] Build ThemeToggle and LanguageSwitcher.
- [ ] Set up `@nuxtjs/i18n` with `prefix_except_default` and locale files.
- [ ] Build the 404 page.
- [ ] Add a component playground page (temporary, not linked in production) or Storybook-like
      preview route for reviewing states.
- [ ] Keyboard and screen-reader pass on the shell.

### Exit criteria

- Shell is responsive from 320 px to 1440 px.
- Theme and language switching work and persist.
- Focus states and mobile menu are accessible.
- No visual regressions in light/dark or EN/PT.

## Phase 3 — Home page (4–6 days)

### Tasks

- [ ] Hero: name, role, value proposition, CTAs, visual.
- [ ] Selected work: 3 featured projects from content.
- [ ] About preview and link to `/about`.
- [ ] Stack section grouped by category.
- [ ] Contact section with email, LinkedIn, GitHub and optional WhatsApp.
- [ ] Footer.
- [ ] Motion reveals and hover states, with reduced-motion fallback.
- [ ] Responsive pass on real devices.
- [ ] Draft Lighthouse run (not final).

### Exit criteria

- Home tells a coherent story in under 30 seconds of scrolling.
- All copy is final in EN and PT.
- No layout shift from images or fonts.
- Lighthouse draft ≥ 90 performance, ≥ 95 accessibility.

## Phase 4 — Projects and case studies (5–8 days)

### Tasks

- [ ] Build the projects index with a card grid.
- [ ] Build the case-study template: header, meta, cover, prose, gallery, links, prev/next.
- [ ] Define the content schema (TypeScript or `@nuxt/content`).
- [ ] Migrate/author 3–6 case studies in EN and PT.
- [ ] Add cover and gallery images with responsive sizes and alt text.
- [ ] Add project filters only if there are enough projects to justify them.
- [ ] Add per-project SEO metadata and Open Graph images.
- [ ] Verify external links and confidentiality.

### Exit criteria

- Every project has a complete case study in both languages.
- Project pages are linked from home and the index.
- No missing images, broken links or placeholder text.

## Phase 5 — i18n, SEO and metadata (2–4 days)

### Tasks

- [ ] Complete locale files and run the key-parity test.
- [ ] Configure `hreflang`, canonical URLs and `lang`.
- [ ] Add `@nuxtjs/seo`: sitemap, robots, schema.org, OG image.
- [ ] Add Person/WebSite/ProfilePage/CreativeWork structured data.
- [ ] Add `siteUrl` runtime config and canonical base URL.
- [ ] Verify 404 behavior and unknown routes.
- [ ] Verify OG previews in LinkedIn, X/Twitter and WhatsApp.
- [ ] Submit the sitemap to Search Console/Bing (after launch).

### Exit criteria

- Both locales have complete metadata.
- Sitemap includes all routes and locales.
- No duplicate or conflicting canonical tags.
- Social previews render correctly.

## Phase 6 — Polish: accessibility, performance, analytics (3–5 days)

### Tasks

- [ ] axe audit on home, projects, case study, about and 404.
- [ ] Keyboard-only pass and screen-reader spot check.
- [ ] Contrast audit, especially the blue signal accent on dark backgrounds.
- [ ] Reduced-motion pass.
- [ ] Image and font optimization; verify budgets.
- [ ] Bundle analysis (`nuxi analyze`) and remove unused dependencies.
- [ ] Add analytics and the agreed events.
- [ ] Cross-browser test: Chrome, Firefox, Safari, Edge.
- [ ] Test 320 px, 375 px, 768 px, 1024 px, 1440 px.
- [ ] Check 200% zoom and forced colors.

### Exit criteria

- No critical/serious axe issues.
- Performance budgets in [04-architecture-and-design.md](./04-architecture-and-design.md) met.
- Analytics works without console errors or privacy violations.
- No horizontal scroll on any tested width.

## Phase 7 — QA and launch (2–3 days)

### Tasks

- [ ] Content freeze; proofread EN and PT.
- [ ] Run the full QA checklist (below).
- [ ] Tag production: `git tag v1.0.0 && git push origin v1.0.0`.
- [ ] Review the v2 tree and confirm CI is green: `git ls-tree -r --name-only v2`.
- [ ] Create the release commit on `main` that replaces its tree with `v2`'s tree (see
      [03-deployment.md](./03-deployment.md#7-release-and-rollback-plan)):
      `git switch main && git rm -rf . && git checkout v2 -- .`
- [ ] Commit and push: `git commit -m "feat: release portfolio v2" && git push origin main`.
- [ ] Watch the deploy workflow; verify the `github-pages` environment.
- [ ] Configure/verify custom domain and HTTPS, if applicable.
- [ ] Submit sitemap; update Search Console property if the domain changed.
- [ ] Verify analytics and Open Graph previews in production.
- [ ] Announce/update LinkedIn, GitHub profile and CV links.
- [ ] After 1–2 stable weeks: delete `gh-pages`, remove the package and update the README.

### Exit criteria

- Production is live and verified.
- Rollback path is known and tested.
- The README documents local setup, content editing and deployment.

## QA checklist

### Content

- [ ] Every page has final EN and PT copy.
- [ ] No typos, placeholder text or “Lorem ipsum”.
- [ ] Project links, CV link and social links work.
- [ ] Dates, roles and company names are correct.
- [ ] Confidential information removed.
- [ ] Image alt text is meaningful.

### Functionality

- [ ] Navigation and anchors work on desktop and mobile.
- [ ] Mobile menu opens, closes, traps focus and returns focus.
- [ ] Theme toggle persists after reload.
- [ ] Language switcher keeps the current page.
- [ ] External links open safely (`rel="noopener noreferrer"` if using `target="_blank"`).
- [ ] 404 page works for unknown routes.
- [ ] No console errors or failed network requests.

### Accessibility

- [ ] Keyboard-only pass.
- [ ] Visible focus on all interactive elements.
- [ ] Skip link works.
- [ ] Headings are in order; one `h1` per page.
- [ ] Contrast ≥ 4.5:1 for body text.
- [ ] Reduced motion respected.
- [ ] Screen reader spot check.
- [ ] 200% zoom and 320 px width.

### Performance

- [ ] Lighthouse mobile ≥ 95 on home and a case study.
- [ ] LCP < 2.0 s, CLS < 0.05, INP < 200 ms.
- [ ] Initial JS ≤ 150 KB gzip.
- [ ] Hero image ≤ 150 KB; project covers ≤ 200 KB.
- [ ] No unused font weights or icon fonts.
- [ ] Sitemap and robots reachable.

### Deployment

- [ ] Pages source is GitHub Actions.
- [ ] `NUXT_APP_BASE_URL` matches the final URL.
- [ ] No asset 404s.
- [ ] Custom domain DNS and HTTPS.
- [ ] Old URL redirects.
- [ ] Rollback tag exists.
- [ ] `gh-pages` removal scheduled.

## Post-launch

### Week 1

- Monitor analytics and Search Console.
- Fix any layout, translation or link issues.
- Check 404 reports and add redirects if needed.
- Confirm mobile behavior on real devices.

### Month 1

- Review Lighthouse and real-user performance.
- Add one new case study to test the content workflow.
- Decide whether a blog, “uses” page or testimonials are worth adding.
- Consider Cloudflare Pages if custom headers, redirects or PR previews become important.

### When Nuxt 5 ships

- Wait for a stable release and module support (i18n, SEO, image, fonts, content).
- Upgrade in a separate branch; keep the static output contract.
- Do not combine the Nuxt 5 upgrade with a redesign or content migration.

## Definition of done (v2.0)

- [ ] New design system implemented and documented.
- [ ] Home, projects index, 3–6 case studies, about and 404 shipped.
- [ ] EN/PT with localized URLs and `hreflang`.
- [ ] Dark/light mode, responsive, reduced motion.
- [ ] SEO metadata, sitemap, robots, OG images, structured data.
- [ ] Performance and accessibility budgets met.
- [ ] Analytics and events working.
- [ ] CI and GitHub Pages deployment automated.
- [ ] `v1.0.0` tag and rollback plan.
- [ ] README updated.
- [ ] `gh-pages`, Vuetify, MDI font, SCSS duplication and Nuxt 3 removed.
