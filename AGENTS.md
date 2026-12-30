# AGENTS.md

Guidance for AI coding agents working on this repository.

## Project

Personal portfolio of **Santiago Nicle**, a **backend developer**. The site showcases
backend work: APIs, services, data modeling, infrastructure, and the engineering
decisions behind them.

It started from an Astro portfolio starter; the placeholder copy has been replaced
with the owner's real profile and projects. The site is bilingual: Spanish at the
root (default, LATAM audience) and English under `/en/`. Every content change must be made in both languages.

### Positioning rules

- The voice is a backend engineer's: emphasize architecture, reliability,
  performance, data, scalability, observability, and trade-offs.
- Project write-ups should explain the problem, the technical decisions, and the
  measurable outcome — not just the stack.
- Do not invent experience, employers, metrics, or projects. Ask the owner when
  real data is missing; leave clearly marked placeholders otherwise.
- Keep the site minimal and fast. No new runtime dependencies or client-side
  frameworks unless explicitly requested.

## Stack

- [Astro](https://docs.astro.build) 7 (static output), TypeScript strict
- Tailwind CSS v4 via `@tailwindcss/vite` + `@tailwindcss/typography`
- Content Collections (Zod schemas) for projects
- `@astrojs/sitemap`, Astro Fonts API (Geist, Geist Mono)
- Node.js >= 22

## Structure

```
src/
  site.config.ts      # SITE (name, email, social, CV paths), SITE_COPY per locale and NAV_LINKS
  i18n/ui.ts          # locales, UI strings and URL helpers (localizePath, withBase)
  data/profile.ts     # about, experience, education, skills per locale
  data/projectMedia.ts  # per-project screenshots and diagrams, with captions per locale
  content.config.ts   # "work" collection schema
  content/work/<lang>/*.md  # one project per file and locale; filename = URL slug (/work/<slug>)
  views/              # page bodies shared by the en and es routes
  assets/foto-perfil.png  # square profile photo, transparent background (optimized by astro:assets)
  assets/projects/<slug>/ # screenshots (NN-*.png, mobile-NN-*.png) and diagrams/*.svg; see its README
  components/         # Astro components (Header, Footer, WorkRow, ThemeToggle, ...)
  layouts/BaseLayout.astro  # SEO, canonical and Open Graph metadata
  pages/              # thin routes: index, about, work/*, 404, and the same under es/
  styles/global.css   # design tokens (light/dark) and Tailwind @theme
  utils/              # small helpers
public/               # favicons, og-santiago-nicle-<lang>.jpg share cards, robots.txt, manifest, cv/ (downloadable PDFs)
astro.config.mjs      # site URL, integrations, fonts
```

## Conventions

- **Site copy** lives in `src/site.config.ts` and `src/data/profile.ts`; UI strings
  live in `src/i18n/ui.ts`. Components read from them. Do not hardcode name, role,
  email, social links or UI text in components.
- **Internal links** must use `localizePath(lang, path)`, and public assets
  `withBase(path)`: the site is served from the `/portfolio` sub-path.
- **Project media**: screenshots and architecture diagrams live in
  `src/assets/projects/<slug>/` and are listed, ordered and captioned (both locales)
  in `src/data/projectMedia.ts`. The detail page renders a cover, an architecture
  section (tabs when there are several diagrams) and a gallery; everything opens
  in the shared `<Lightbox />`. Redact personal or client data before adding a
  screenshot. Diagrams are SVG rendered from the projects' `.puml` sources.
- **SEO**: `BaseHead` emits canonical, hreflang, Open Graph and schema.org JSON-LD.
  Pages pass `structuredData` (built with `src/utils/structuredData.ts`: Person,
  WebSite, project + breadcrumb), `type="article"` and the cover as `image` on
  project pages, and `noindex` on the 404. GitHub Pages serves one `404.html`
  (Spanish); it redirects missing `/en/...` URLs to `/en/404/`.
- **Analytics**: GoatCounter (cookieless, no consent banner), configured by
  `SITE.analytics.goatcounter` and loaded only in production by
  `src/components/Analytics.astro`. Page views are counted on `astro:page-load`;
  to track a click, add `data-track="<event-name>"` to the element (or the
  `track` prop on `<Button>`). Keep event names kebab-case.
- **CV download**: drop `santiago-nicle-cv-en.pdf` / `santiago-nicle-cv-es.pdf` into
  `public/cv/`; the download button appears automatically for that locale.
- **Projects** are Markdown files in `src/content/work/` that must satisfy the
  schema in `src/content.config.ts`:
  `title`, `summary` (max 160 chars), `role`, `date` (start), optional `endDate`
  (omit for ongoing work), `context`, `order`, `tags[]`, optional `cover`, `url`,
  `repo`, plus `featured` (shown on the home page) and `draft` flags. Use `draft: true` for
  unfinished entries.
- **Styling** uses the design tokens in `src/styles/global.css`
  (`--paper`, `--ink`, `--ink-soft`, `--signal`, `--line`, `--surface`).
  Stack items use `<Tag>`; section headings use `<SectionHeading index={n}>`.
  Never hardcode hex colors in components; keep dark mode working via the `.dark` class.
- Use the `@/*` path alias for imports from `src/`.
- Code, comments, identifiers, and commit messages in English.
  Commits follow Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:` ...).
- `SITE_URL` and `BASE_PATH` in `astro.config.mjs` must match the production URL
  (`https://niclesanti.github.io/portfolio/`); they drive the sitemap and
  canonical/OG URLs. Keep `public/robots.txt` in sync.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

Other commands:

| Command | Purpose |
| --- | --- |
| `npm run check` | Type-check (`astro check`) |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build |

Before finishing a change, run `npm run build`; it must pass with no type errors.
There is no test suite — verify visual changes in the browser (light and dark mode,
mobile and desktop widths).

The package manager is **npm** (`package-lock.json`). CI (`.github/workflows/ci.yml`)
runs `npm ci` and `npm run build`; `.github/workflows/deploy.yml` builds and
publishes to GitHub Pages on every push to `main`. Do not add other lockfiles
(pnpm, yarn, bun).

CI also checks internal links and anchors (lychee, offline) and runs Lighthouse CI
(`lighthouserc.json`): accessibility and SEO below 95 fail the build. Keep both
passing; fix the page rather than lowering a threshold.

**Licensing**: code is MIT; personal content (photo, texts, CV, screenshots,
diagrams, share images, brand icons) is © Santiago Nicle. New personal assets
fall under that clause; update the list in `CONTENT-LICENSE.md` if they live elsewhere.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
