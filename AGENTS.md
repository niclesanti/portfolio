# AGENTS.md

Guidance for AI coding agents working on this repository.

## Project

Personal portfolio of **Santiago Nicle**, a **backend developer**. The site showcases
backend work: APIs, services, data modeling, infrastructure, and the engineering
decisions behind them.

It started from an Astro portfolio starter, so some copy and content are still
placeholders (`John Doe`, frontend/design-oriented projects). Replacing them with
real backend-focused content is expected work.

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
- `@astrojs/sitemap`, Astro Fonts API (Fraunces, Inter, Space Mono)
- Node.js >= 22

## Structure

```
src/
  site.config.ts      # SITE (name, role, tagline, social, locale) and NAV_LINKS — single source of site copy
  content.config.ts   # "work" collection schema
  content/work/*.md   # one project per file; filename = URL slug (/work/<id>)
  components/         # Astro components (Header, Footer, WorkRow, ThemeToggle, ...)
  layouts/BaseLayout.astro  # SEO, canonical and Open Graph metadata
  pages/              # index, about, work/index, work/[id], 404
  styles/global.css   # design tokens (light/dark) and Tailwind @theme
  utils/              # small helpers
public/               # favicons, og-image, robots.txt, manifest
astro.config.mjs      # site URL, integrations, fonts
```

## Conventions

- **Site copy** lives in `src/site.config.ts`; components read from it. Do not
  hardcode name, role, email, or social links in components.
- **Projects** are Markdown files in `src/content/work/` that must satisfy the
  schema in `src/content.config.ts`:
  `title`, `summary` (max 160 chars), `role`, `date`, `tags[]`, optional `cover`,
  `url`, `repo`, plus `featured` and `draft` flags. Use `draft: true` for
  unfinished entries.
- **Styling** uses the design tokens in `src/styles/global.css`
  (`--paper`, `--ink`, `--ink-soft`, `--signal`, `--line`, `--surface`).
  Never hardcode hex colors in components; keep dark mode working via the `.dark` class.
- Use the `@/*` path alias for imports from `src/`.
- Code, comments, identifiers, and commit messages in English.
  Commits follow Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:` ...).
- `SITE_URL` in `astro.config.mjs` must point to the production domain; it drives
  the sitemap and canonical/OG URLs.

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

> Note: CI (`.github/workflows/ci.yml`) installs with `pnpm --frozen-lockfile`, but the
> repository currently has `package-lock.json` (npm). Keep one package manager;
> do not mix lockfiles.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
