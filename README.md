# apps.bconf.com

Personal app showcase: desktop, Android and web projects in one place.
Built with [Astro](https://astro.build) as a static site and deployed to GitHub Pages.

Live: <https://apps.bconf.com> (English) · <https://apps.bconf.com/ru/> (Russian)

## What's inside

- **Three sections** — desktop (macOS / CLI), mobile (Android), web services, switched by tabs
  without a page reload.
- **Two languages** — English at `/`, Russian at `/ru/`. Default is English; the switch sits in the
  header and keeps the current section.
- **Catalog as data** — every entry lives in `src/data/catalog.ts`: product name, platform,
  repository, optional open URL, install command, thumbnail and bilingual taglines/descriptions.
- **Thumbnails** — `public/shots/<slug>.jpg`, one 4:3 crop per app. Apps without a thumbnail get a
  monogram tile instead of a fake screenshot.
- **Publishing by topic** — a repository appears on the site only if it has the `apps` topic.
  The section comes from `app-desktop` / `app-mobile` / `app-web` (topic wins over the catalog).
- **Release badges** — `scripts/sync-github.mjs` asks the GitHub API for the latest release of each
  repository and writes `src/data/releases.json`. Repositories without releases get no badge; a
  failed request keeps the previous snapshot instead of failing the deploy.
- **Daily refresh** — `.github/workflows/deploy.yml` runs the sync, builds the site and deploys it
  on every push and once a day.

## Local development

```bash
npm ci
npm run dev             # http://127.0.0.1:4321
npm run sync:github     # needs an authenticated gh CLI
npm run build
```

Astro 7 builds native binaries for x86-64-v3; on CPUs without AVX2/BMI2 (e.g. Ivy Bridge) the
compiler binding crashes with `Illegal instruction`. Build on CI or a newer machine.

## Adding an app

1. Add the topics to the repository: `apps` plus `app-desktop`, `app-mobile` or `app-web`.
2. Append an entry to `apps` in `src/data/catalog.ts`:

```ts
{
  slug: 'example',
  name: 'Example',                     // product name, as in the app's README
  platform: 'web',                     // 'desktop' | 'mobile' | 'web'
  repo: 'example',                     // repository under github.com/mikhail-angelov
  url: 'https://example.bconf.com',    // optional: "Open" button
  install: 'brew install --cask mikhail-angelov/tap/example', // optional: "Install" chip
  shot: '/shots/example.jpg',          // optional: thumbnail in public/shots
  tech: ['Web', 'TypeScript'],
  en: { tagline: 'One line, no full stop', description: 'Two or three sentences.' },
  ru: { tagline: 'Одна строка без точки', description: 'Два-три предложения.' },
}
```

The release badge and the section are picked up automatically on the next sync.

## Deployment

GitHub Pages, custom domain `apps.bconf.com` (see `public/CNAME`).
DNS: `CNAME apps -> mikhail-angelov.github.io`.
