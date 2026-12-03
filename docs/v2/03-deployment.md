# 03 — Deployment

## 1. Short answer

**Yes — there is a better way than the `gh-pages` npm package.** Use GitHub's official
GitHub Actions pipeline:

1. Build the site in a GitHub Actions runner.
2. Upload the static output with `actions/upload-pages-artifact`.
3. Deploy it with `actions/deploy-pages`.

This is the method GitHub documents today, and Nuxt documents it for Nuxt 4. The
`gh-pages` package (push build output to a `gh-pages` branch) still works, but it is the
legacy path and has real downsides for this project.

## 2. Why the Actions artifact pipeline is better

| | `gh-pages` branch (today) | GitHub Actions artifact (proposed) |
| --- | --- | --- |
| Build location | Your machine | GitHub runner, reproducible |
| Build log | Local terminal | Actions log, shareable |
| Deploy history | Git commits on a branch | GitHub Pages environment + deployment history |
| CI checks | None unless added separately | Lint, typecheck, tests and build can gate deployment |
| Extra branch | `gh-pages` must exist and be maintained | No deploy branch |
| Jekyll workarounds | `.nojekyll` and `buildAssetsDir: 'assets'` | Not needed; Actions deployments skip Jekyll |
| Build frequency limit | 10 builds/hour soft limit | Limit does not apply to custom Actions workflows |
| Rollback | Rebuild locally or revert branch | Re-run a previous workflow / revert the commit |
| Secrets on your machine | Needed for push | `GITHUB_TOKEN`, scoped to the workflow |

The last Jekyll point matters: the current `buildAssetsDir: 'assets'` comment exists only
because branch-based GitHub Pages runs Jekyll and ignores folders starting with `_`. With
the Actions artifact pipeline, the default `_nuxt` directory works. That workaround and
`.nojekyll` can be removed.

## 3. Recommended deployment architecture

```text
push to main
   │
   ▼
GitHub Actions: build job
   ├─ checkout
   ├─ setup Node 26 + cache
   ├─ npm ci
   ├─ npm run lint / typecheck / test   (optional in deploy workflow; better in ci.yml)
   ├─ npm run generate
   └─ upload .output/public as Pages artifact
   │
   ▼
GitHub Actions: deploy job
   └─ deploy-pages → github-pages environment → live site
```

### Repository settings

1. GitHub → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Do not configure a branch source. The workflow owns the artifact.
3. Add a branch protection rule for `main`: require PR, require the CI check, disallow
   force pushes.
4. Add Dependabot for `npm` and `github-actions`.

### Workflow

Create `.github/workflows/deploy.yml` on `main` (the `v2` branch can contain it; it only
triggers on `main`).

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    # Guard against a manual run from v2 replacing production.
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6

      - uses: actions/setup-node@v6
        with:
          node-version: 26
          cache: npm

      - run: npm ci
      - run: npm run generate
        env:
          # Repository page without a custom domain:
          NUXT_APP_BASE_URL: /portfolio/
          # With a custom domain, use: /

      - uses: actions/upload-pages-artifact@v4
        with:
          path: .output/public

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

Notes:

- The `if` guard matters: `workflow_dispatch` can be started from any branch, and without it
  a manual run from `v2` would deploy the redesign over production. Alternatively, remove
  `workflow_dispatch` entirely and deploy only on pushes to `main`.
- `npm run test` assumes the script exists. In Phase 1, start CI with `lint`, `typecheck` and
  `generate`; add `test` as soon as the first tests land.
- `npm run generate` is `nuxt generate`. It pre-renders the site into `.output/public`.
  Nuxt also documents `npx nuxt build --preset github_pages`, which produces the same
  static output. Pick one and keep it consistent.
- `NUXT_APP_BASE_URL` **must** start and end with `/`. With the repository page it is
  `/portfolio/`; with a custom domain it is `/`.
- If you switch to pnpm: `corepack enable`, `pnpm install --frozen-lockfile`,
  `pnpm run generate`, and `cache: pnpm` in `setup-node`.
- Do not put deployment secrets in the build. Everything here is public and static.
- Keep `concurrency` so two pushes cannot deploy out of order. `cancel-in-progress: true`
  cancels an older run when a newer commit lands; use `false` if you prefer every
  production deployment to finish.

### CI checks (separate workflow)

Do not put slow checks only in the deploy workflow, because a failed deploy still means a
failed production push. Add `.github/workflows/ci.yml` for pull requests:

```yaml
name: CI

on:
  pull_request:
    branches: [main, v2]
  push:
    branches: [v2]

permissions:
  contents: read

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v6
        with:
          node-version: 26
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm run test
      - run: npm run generate
        env:
          NUXT_APP_BASE_URL: /portfolio/
```

This gives `v2` a live build signal without touching production. Add Lighthouse CI or
Playwright later if they earn their maintenance cost.

## 4. Custom domain (recommended)

A custom domain removes the `/portfolio` base path and makes the site portable if you
change hosts later.

### Recommended setup

1. Choose a domain, for example `williammeier.dev` or `williammeier.com`.
2. Add `public/CNAME` containing only the domain:

   ```text
   williammeier.dev
   ```

   Nuxt copies `public/` into `.output/public/`, so the CNAME is deployed with the site.

3. Configure DNS at the registrar:
   - **Apex domain** (`williammeier.dev`): GitHub Pages A and AAAA records from the
     official docs.
   - **`www` or subdomain**: CNAME to `williammeier.github.io`.
4. In GitHub → Settings → Pages, enter the custom domain and enable **Enforce HTTPS**.
5. Set `NUXT_APP_BASE_URL: /` in the deploy workflow and `siteUrl` in runtime config to
   the custom domain.
6. Verify that `https://williammeier.github.io/portfolio` redirects to the new domain.
7. Update the canonical URL, sitemap and Search Console property.

If the domain uses Cloudflare, set the DNS records to **DNS only** while GitHub provisions
the certificate, then optionally enable the proxy. Proxying during provisioning can block
the HTTP-01 challenge.

### Fallback: keep the repository URL

If a custom domain is not worth the cost right now:

- Keep `NUXT_APP_BASE_URL: /portfolio/`.
- Keep the canonical URL as `https://williammeier.github.io/portfolio`.
- All internal links must go through `NuxtLink`, `withBase()` or another base-URL-aware
  helper. Never hardcode `/portfolio/...` in components.
- A future domain migration is easier if the site already uses base-aware helpers.

## 5. Previews while building v2

GitHub Pages has **no pull-request preview deployments**. It serves one site per repository.
Do not point the `v2` branch at the production Pages site; it would replace the live site
before launch.

Options, in order of effort:

| Option | What you get | Cost / trade-off |
| --- | --- | --- |
| Local preview (`npm run dev`, `npm run preview`) | Instant feedback | Only you can see it |
| CI build check on PRs | Proof that `v2` builds | No visual preview |
| Cloudflare Pages Git integration | A live URL per branch/PR | Extra platform; free tier limits |
| Temporary subpath deploy | Share a `/v2-preview/` build on Pages | Fragile, pollutes production, not recommended |

**Recommendation:** start with local preview plus the CI build check. If you want to share
the redesign before launch, connect the repository to Cloudflare Pages as a preview host:

- Build command: `npm run generate`
- Output directory: `.output/public`
- Environment: `NUXT_APP_BASE_URL=/` (Cloudflare serves at the root)
- Every branch/PR gets a preview URL.
- Production can stay on GitHub Pages.

Cloudflare Pages free tier (checked late 2026): 500 builds/month, 20,000 files, 25 MiB per
file and unlimited static bandwidth. Limits change; verify before relying on them.

## 6. Alternative hosts

| Host | Strengths | Weaknesses | Fit for this portfolio |
| --- | --- | --- | --- |
| **GitHub Pages** | Free, GitHub-native, Fastly CDN, custom domain, Actions deploys | 1 GB site, 100 GB/month soft bandwidth, no PR previews, no custom headers/redirects, static only | **Best default** |
| **Cloudflare Pages** | PR previews, unlimited static bandwidth, custom headers/redirects, Functions, fast CDN | Another account/platform; build limits; project configuration | Best if previews or headers matter |
| **Vercel** | Great DX, previews, analytics | Overkill for static; free tier terms change | Fine, unnecessary |
| **Netlify** | Forms, redirects, previews | Similar overkill; free tier terms change | Fine, unnecessary |

GitHub Pages limits for this project are not a concern: a portfolio with optimized images
will be far below 1 GB, and 100 GB/month is a large soft cap. The real limitation is the
lack of PR previews and custom response headers, not capacity.

## 7. Release and rollback plan

`v2` is an **orphan branch** with no shared history with `main`. Do not use a normal PR merge
for the launch: Git treats the histories as unrelated, and the diff would be misleading. Use
a tree-replacement commit on `main` instead. This preserves `main`'s history and produces one
reviewable release commit.

### Before launch

1. Tag the current production commit: `git tag v1.0.0 && git push origin v1.0.0`.
2. Keep the `gh-pages` branch untouched.
3. Run the full QA checklist on `v2`.
4. Confirm `v2` is complete and its working tree is clean.
5. Review what will be released: `git ls-tree -r --name-only v2`.
6. Confirm CI is green on `v2`.

### Cutover

Create a commit on `main` whose tree exactly matches `v2`:

```bash
git switch main
git rm -rf .
git checkout v2 -- .
git commit -m "feat: release portfolio v2"
git push origin main
```

This deletes the v1 files, adds the v2 app and docs, and leaves a single release commit. If
you prefer a merge instead, use `git merge v2 --allow-unrelated-histories` and explicitly
remove the v1 files afterwards; the tree replacement above is simpler and less error-prone.

1. The push triggers `deploy.yml`.
2. Watch the build and deploy jobs.
3. Verify the `github-pages` environment URL.
4. If the site uses a custom domain, verify HTTPS and the redirect from the old URL.
5. Run the post-deploy checklist below.

### Rollback

In order of preference:

1. **Revert the release commit** on `main` and push. The deploy workflow runs again with the
   previous code.
2. **Re-run the previous successful deploy workflow.** It rebuilds the earlier commit and
   deploys it again; the committed lockfile makes that reproducible. The `v1.0.0` tag is the
   reliable source for this.
3. **Temporarily switch Pages back to the `gh-pages` branch** if the new pipeline itself is
   broken. Keep the branch until the new site has been stable for 1–2 weeks.

### After stability

- Delete the `gh-pages` branch.
- Remove `gh-pages` from `devDependencies` and the `deploy` script.
- Remove `.nojekyll` and the `buildAssetsDir: 'assets'` workaround.
- Update the README with the new deployment process.

## 8. Analytics and privacy

The current site injects the GA4 snippet directly in `nuxt.config.ts`. For v2:

- Prefer a cookieless tool: **Cloudflare Web Analytics** (if the domain is on Cloudflare),
  **Plausible** or **Umami**. No cookie banner for basic, anonymized analytics in most
  jurisdictions, but check your audience.
- If GA4 is required, use `nuxt-gtag` or `@nuxt/scripts` instead of an inline snippet, and
  implement **Consent Mode v2** so analytics does not run before consent where required.
- Track only useful events: CV download, outbound project link, contact click, language
  switch. Do not collect personal data.

## 9. Go-live checklist

- [ ] GitHub Pages source is **GitHub Actions**.
- [ ] `deploy.yml` is green on `main`.
- [ ] `NUXT_APP_BASE_URL` matches the final URL (`/portfolio/` or `/`).
- [ ] No asset 404s in the browser console or network tab.
- [ ] `/`, `/pt`, `/projects`, a case study, `/about` and a missing URL all render correctly.
- [ ] `404.html` is generated and served for unknown routes.
- [ ] `sitemap.xml` and `robots.txt` are reachable.
- [ ] Open Graph images render in LinkedIn, X/Twitter and WhatsApp previews.
- [ ] Custom domain DNS and HTTPS are correct; old URL redirects.
- [ ] Search Console/Bing sitemap submitted (update the property if the domain changed).
- [ ] Analytics receives page views and events.
- [ ] Lighthouse mobile ≥ 95 on home and a case study.
- [ ] README documents setup, content editing and deployment.
- [ ] `v1.0.0` tag exists and the rollback path was tested.
- [ ] `gh-pages` branch and package removed after the stability window.
