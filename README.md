# portfolio

Personal portfolio of **Santiago Nicle**, backend developer (Java & Spring Boot).
Live at **https://niclesanti.github.io/portfolio/** (English) and `/es/` (Spanish).

Built with Astro, TypeScript and Tailwind CSS. See [`AGENTS.md`](AGENTS.md) for the
structure and conventions.

## Development

```bash
npm ci
npm run dev      # http://localhost:4321/portfolio/
npm run build    # type-check and build to dist/
```

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and
publishes it to GitHub Pages. One-time setup: in the repository settings, go to
**Pages → Build and deployment → Source** and choose **GitHub Actions**.
