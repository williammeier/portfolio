# Portfolio v2

Clean rebuild of William Meier's portfolio. The v1 application remains on `main`; this
branch starts from an orphan root commit with only the planning docs and the new stack.

## Stack

- **Nuxt 4.7** with Vue 3.5 and TypeScript 5.9
- **Tailwind CSS 4** with CSS variables for design tokens
- **Reka UI** for accessible, headless primitives
- `@nuxtjs/i18n` — English at `/`, Portuguese at `/pt`
- `@nuxtjs/seo` — sitemap, robots, schema.org, link checking
- `@nuxt/fonts`, `@nuxt/icon`
- Pre-optimized WebP project images served with native `<img>`
- Vitest, Playwright, Axe, ESLint and Prettier
- GitHub Pages deployment via GitHub Actions

No SCSS, Bootstrap or Vuetify.

## Design & content

The design direction is a dark, editorial portfolio: deep navy surfaces, a high-contrast
serif display, thin rules, generous space and a single blue signal color. The current pass is
dark-only; a light theme can be added once the direction is locked.

Content is **static and typed** in [`app/data/portfolio.ts`](app/data/portfolio.ts) — English
and Portuguese in one file, with no JSON data files. Edit that file to change the copy,
experience, projects or stack.

## Requirements

- Node.js 26 LTS (see `.nvmrc`)
- npm 11

```bash
nvm use
npm install
npm run dev
```

The dev server runs at <http://localhost:3000>.

## Scripts

| Script                 | Purpose                                       |
| ---------------------- | --------------------------------------------- |
| `npm run dev`          | Start the Nuxt dev server                     |
| `npm run build`        | Production build (Nitro server output)        |
| `npm run generate`     | Static generation into `.output/public`       |
| `npm run preview`      | Preview the production build                  |
| `npm run lint`         | Run ESLint                                    |
| `npm run lint:fix`     | Run ESLint with autofixes                     |
| `npm run format`       | Format with Prettier                          |
| `npm run format:check` | Check formatting without writing              |
| `npm run typecheck`    | Run Nuxt/Vue TypeScript checks                |
| `npm run test`         | Run Vitest unit tests                         |
| `npm run test:e2e`     | Run Playwright tests (install browsers first) |
| `npm run analyze`      | Analyze the client bundle                     |

For Playwright: `npx playwright install chromium` before `npm run test:e2e`.

## Structure

```text
app/
  assets/css/main.css     # Tailwind 4 entry + design tokens
  components/site/        # Header, footer, menu, headings, reveal, project showcase
  components/ui/          # Reusable primitives
  composables/            # Active-section scroll spy
  data/portfolio.ts       # Static EN/PT content
  layouts/default.vue     # Site shell
  pages/index.vue         # Portfolio home
public/images/projects/   # Project screenshots
public/                   # Favicon and static assets
tests/                    # Vitest + Playwright
docs/v2/                  # Planning and decisions
nuxt.config.ts
```

## Deployment

The site is deployed to GitHub Pages with the official Actions artifact pipeline.

- `NUXT_APP_BASE_URL=/portfolio/` while it is a repository page.
- Use `NUXT_APP_BASE_URL=/` when a custom domain is configured.
- `.github/workflows/ci.yml` runs on `v2` and pull requests.
- `.github/workflows/deploy.yml` runs only on `main`.

`robots.txt` generation is disabled while the site is served from `/portfolio/`, because a
project page cannot own the domain root. Enable `robots.robotsTxt` when using a custom
domain. OG image generation is disabled until it is implemented and `NUXT_APP_SECRET` is
configured.

See [docs/v2/03-deployment.md](docs/v2/03-deployment.md) for the full deployment and rollback
plan.

## Planning

The product, stack, architecture and roadmap decisions live in
[docs/v2/README.md](docs/v2/README.md).
