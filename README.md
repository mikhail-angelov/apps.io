# apps.bconf.com

Personal app showcase: desktop, Android and web projects in one place.
Built with [Astro](https://astro.build) as a static site and deployed to GitHub Pages.

## What's inside

- **Three sections** — desktop (macOS / CLI), mobile (Android), web services.
- **Catalog as data** — every entry lives in `src/data/catalog.ts`: name, tagline, description,
  repository, optional homepage, tech tags.
- **Release badges** — `scripts/sync-releases.mjs` asks the GitHub API for the latest release of
  each repository and writes `src/data/releases.json`. Repositories without releases simply get
  no badge. A failed request keeps the previous snapshot instead of failing the deploy.
- **Daily refresh** — the GitHub Actions workflow (`.github/workflows/deploy.yml`) runs the sync,
  builds the site and deploys it, on every push and once a day.

## Local development

```bash
npm ci
npm run dev          # http://127.0.0.1:4321
npm run sync:releases  # needs an authenticated gh CLI
npm run build
```

## Adding an app

Append an entry to `apps` in `src/data/catalog.ts`:

```ts
{
  slug: 'example',
  name: 'example',
  platform: 'web',            // 'desktop' | 'mobile' | 'web'
  tagline: 'One line, no full stop',
  description: 'Two or three sentences about what it does and what it deliberately does not do.',
  repo: 'example',            // repository name under github.com/mikhail-angelov
  homepage: 'https://example.bconf.com',
  tech: ['Web', 'TypeScript'],
}
```

The release badge is picked up automatically on the next sync.

## Deployment

GitHub Pages, custom domain `apps.bconf.com` (see `public/CNAME`).
DNS: `CNAME apps -> mikhail-angelov.github.io`.
