# Personal Website — Bill Acha

Simple, mobile-responsive personal site with a backend-engineering focus. Built with [Astro](https://astro.build) + [Tailwind CSS](https://tailwindcss.com), deployed to GitHub Pages.

## Stack

- **Astro 6** — static, zero JS by default
- **Tailwind CSS 3** — utility styling, dark mode, mobile-first
- **TypeScript** — typed content data model
- **GitHub Actions** — auto-deploy on push to `main`

## Local development

```bash
npm install
npm run dev      # http://localhost:4321/personal-website
npm run build    # → dist/
npm run preview  # serve dist/ locally
```

## Editing content

Single source of truth: [`src/content/data.ts`](./src/content/data.ts). Update profile, experience, skills, education there — components re-render automatically.

Replace [`public/cv.pdf`](./public/cv.pdf) with a new CV when needed.

## Deployment

Two GitHub Pages modes are supported via env vars `SITE` and `BASE` (see [`astro.config.mjs`](./astro.config.mjs)).

### Option A — Project site (default)

Repo: any name (e.g. `personal-website`). URL: `https://<user>.github.io/personal-website/`.

The shipped workflow at [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) is preconfigured for this mode:

```yaml
SITE: https://acha-bill.github.io
BASE: /personal-website/
```

### Option B — User site

Repo: `acha-bill.github.io`. URL: `https://acha-bill.github.io/`.

In `deploy.yml`, change to:

```yaml
SITE: https://acha-bill.github.io
BASE: /
```

### GitHub setup

1. Push to `main`.
2. Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The workflow runs automatically. Visit the published URL when complete.

## Project structure

```
src/
├── content/data.ts        # profile, experience, skills, education
├── components/            # Hero, About, Experience, Skills, Education, Contact, Nav
├── layouts/Base.astro     # html shell, meta, theme toggle
├── lib/url.ts             # base-aware URL helper
├── pages/index.astro      # single-page composition
└── styles/global.css      # tailwind + base styles
public/
├── cv.pdf
└── favicon.svg
.github/workflows/deploy.yml
```

## License

Content © Bill Acha. Code MIT.
