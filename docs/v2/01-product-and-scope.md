# 01 — Product and scope

## 1. Why v2 exists

The current site works, but it carries decisions that will get more expensive over time:

- **Framework is unsupported.** Nuxt 3 reached end of life on 2026-07-31. The site keeps
  working, but it no longer receives security patches.
- **Three styling systems overlap.** Tailwind, hand-written SCSS and Vuetify are used at the
  same time, which makes the bundle larger and the design harder to change.
- **Content does not scale.** Projects and jobs live in JSON files with translated fields
  side by side. Adding a case study means editing code-shaped data, not content.
- **The site is one page.** There is no place to explain a project in depth, which is the
  most valuable content for recruiters and clients.
- **SEO is limited.** `no_prefix` i18n gives both languages the same URLs, there is no
  per-page metadata, sitemap, Open Graph image or structured data.
- **Deployment is manual.** `gh-pages` pushes build output to a branch from a local machine.
  There is no CI, no deployment log and no protection against publishing a broken build.
- **Runtime is EOL.** `engines.node >= 25` points at a line that is already unsupported.

v2 is a deliberate rewrite, not an incremental patch. The goal is a site that is easier to
update, faster, more accessible and better at telling the story behind the work.

## 2. Goals

### Primary goals

1. **Make the work understandable.** Each selected project gets a case study with context,
   role, constraints, decisions and outcome — not just a screenshot and a stack list.
2. **Make a strong first impression.** A distinctive visual direction, clear hierarchy and
   fast load. The site itself should be evidence of front-end craft.
3. **Make updates cheap.** Adding a project or changing a job should not require touching
   layout code.
4. **Be findable and shareable.** Proper titles, descriptions, canonical URLs, `hreflang`,
   sitemap, Open Graph images and structured data.
5. **Be usable by everyone.** WCAG 2.2 AA, keyboard navigation, reduced motion, good
   contrast, responsive from 320 px up.
6. **Ship reliably.** CI checks and an automated, reproducible deploy.
7. **Stay maintainable.** One styling system, one content model, supported dependencies.

### Secondary goals

- Show personality without sacrificing readability.
- Support English and Portuguese with localized URLs.
- Keep the door open for a blog, talks or a “uses” page later.
- Use the site as a playground for modern, production-appropriate techniques — not trends
  for their own sake.

### Non-goals

- Becoming a full web application.
- A CMS in the first release.
- A blog in the first release.
- A contact form backend on GitHub Pages.
- Preserving the current design pixel-for-pixel.
- Supporting browsers older than the current evergreen baseline (last two versions of
  Chrome, Edge, Firefox and Safari).

## 3. Audience

| Audience | What they need | What the site should do |
| --- | --- | --- |
| Recruiters / hiring managers | Quick signal: role, seniority, stack, proof | Clear hero, scannable experience, 3–6 strong case studies, CV download |
| Potential clients / collaborators | Evidence of judgment and delivery | Case studies with problem, approach and outcome; contact links |
| Other developers | Interesting implementation details | Short technical notes inside case studies, clean code, no gimmicks |
| Portuguese-speaking audience | Native-language version | Full PT translation at `/pt`, not a machine-translated afterthought |

## 4. Success metrics

These are targets, not vanity metrics.

| Metric | Target |
| --- | --- |
| Lighthouse Performance (mobile) | ≥ 95 on the home page and a project page |
| Lighthouse Accessibility / Best Practices / SEO | ≥ 95 |
| LCP (mobile, 4G) | < 2.0 s |
| CLS | < 0.05 |
| INP | < 200 ms |
| Initial JS (gzip, route entry) | ≤ 150 KB |
| Total initial page weight | ≤ 1 MB |
| Case studies published at launch | 3–6 |
| Broken internal links | 0 |
| Translation key coverage | 100% for both locales |

Analytics can track CV downloads, outbound project links, contact clicks and language
switches. Do not add goals that require personal data.

## 5. Information architecture

### Routes

| Page | English | Portuguese | Notes |
| --- | --- | --- | --- |
| Home | `/` | `/pt` | Hero, selected work, about preview, stack, contact |
| Projects | `/projects` | `/pt/projects` | Grid of all projects |
| Case study | `/projects/[slug]` | `/pt/projects/[slug]` | Long-form project page |
| About | `/about` | `/pt/about` | Bio, experience, CV, stack |
| 404 | `/404` | `/pt/404` | Helpful links back to home/work |

Keep the same slugs in both languages for simplicity and stable links. The locale prefix is
the only difference. If a project title changes, add a redirect/alias rather than breaking
the old URL.

### Navigation

- Primary: **Work**, **About**, **Contact**.
- Secondary: theme toggle, language switcher, GitHub and LinkedIn icon links.
- Mobile: accessible menu button with `aria-expanded`, focus trap, Escape to close and
  body scroll lock.
- Footer: email, social links, location/timezone, copyright, “Built with Nuxt”.
- A skip link to main content on every page.

## 6. Page content outlines

### Home

1. **Hero** — name, role, one-sentence value proposition, primary CTA “See selected work”,
   secondary CTA “Download CV”. Optional portrait or abstract visual.
2. **Selected work** — 3 featured projects, each with a strong image, one-line outcome and
   stack. Link to the case study.
3. **About preview** — 2–3 sentences on how you work and what you care about. Link to
   `/about`.
4. **Stack** — grouped by category (front-end, back-end, tooling, data), not a wall of logos.
5. **Contact** — email, LinkedIn, GitHub, WhatsApp (optional). No fake form.
6. **Footer**.

### Projects index

- Short intro: what kinds of problems you like working on.
- Grid of 6–9 projects, newest or most relevant first.
- Each card: cover, title, one-line summary, stack tags, year, link.
- Optional filter by category or technology only if there are enough projects to justify it.

### Case study

1. Title, subtitle, year, role, timeline, stack.
2. Hero image.
3. **Context** — the problem, the users, the constraints.
4. **Role** — what you owned and what the team owned.
5. **Approach** — key decisions and trade-offs, with 2–4 supporting visuals.
6. **Outcome** — measurable results if available; otherwise what shipped and what changed.
7. **Reflection** — what you would do differently.
8. Links to the live product and/or repository.
9. Previous/next project.

Avoid confidential details. If a project is under NDA, describe the problem and your role
without naming clients or exposing data.

### About

- Longer bio (3–5 paragraphs).
- Experience timeline with company, role, period, location and 1–3 highlights.
- Stack grouped by category.
- CV download (PDF), updated.
- Optional: speaking, writing, community, education.

### 404

- Short message, links to home, work and contact.
- Preserve the site shell so it does not feel like a dead end.

## 7. Content inventory

Before implementation, collect and write:

### Profile

- [ ] Final name and professional title.
- [ ] One-sentence value proposition (EN + PT).
- [ ] Short bio (2–3 sentences) and long bio (3–5 paragraphs), both languages.
- [ ] Location, timezone and working preferences (remote/hybrid).
- [ ] Email, LinkedIn, GitHub, WhatsApp (decide whether to keep WhatsApp public).
- [ ] Updated CV PDF in English and Portuguese.
- [ ] High-quality portrait or chosen visual for the hero/contact sections.

### Projects (3–6 for launch)

For each project:

- [ ] Title and slug.
- [ ] One-line summary and 2–3 paragraph overview.
- [ ] Year, role, team size, timeline.
- [ ] Problem/context, constraints.
- [ ] Approach and key technical decisions.
- [ ] Outcome/metrics (or honest qualitative result).
- [ ] Stack tags.
- [ ] Cover image and 2–4 supporting images (consistent aspect ratio).
- [ ] Live URL and/or repository URL, if public.
- [ ] Confidentiality check.
- [ ] EN + PT copy.

### Experience

- [ ] Companies, roles, periods, locations.
- [ ] 1–3 concrete highlights per role (impact, not responsibilities).
- [ ] Technologies per role (reuse stack IDs).

### Stack

- [ ] Canonical names, icons, brand colors, categories.
- [ ] Remove technologies that are no longer relevant.
- [ ] Prefer on-demand icons or SVGs; do not ship a full icon font.

## 8. MVP vs. later

### MVP (v2.0)

- Home, projects index, 3–6 case studies, about, 404.
- EN/PT with localized URLs.
- Dark/light mode, responsive layout, reduced motion.
- SEO metadata, Open Graph, sitemap, robots, structured data.
- Performance and accessibility budgets met.
- GitHub Actions deployment to GitHub Pages.
- Privacy-friendly analytics and basic event tracking.
- Updated README with local setup, content editing and deployment instructions.

### Later (v2.x)

- Blog / notes with RSS.
- “Uses” page.
- Testimonials.
- Contact form via a small external service or serverless function.
- Project filtering and search if the number of projects grows.
- Experimental interactive pieces, if they add value.
- Nuxt 5 upgrade once it is stable and the module ecosystem is ready.

## 9. Open product questions

1. Should the site lead with **employment** (recruiter-focused) or **freelance/client work**?
   This changes the hero copy and the case-study selection.
2. Which 3–6 projects are strong enough to carry the site? The current two may not be enough.
3. Is there any confidential work that can be described anonymously?
4. Is a custom domain approved? Which one?
5. Should Portuguese be a full translation or a shorter localized version?
6. Is WhatsApp appropriate for a professional audience, or should it be email/LinkedIn only?
7. Is a CV download enough, or is a separate “hire me” page needed?

Answer these before Phase 0 ends; they affect content and design more than code.
