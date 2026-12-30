# portfolio

Personal portfolio of **Santiago Nicle**, backend developer (Java & Spring Boot).
Live at **https://niclesanti.github.io/portfolio/** (Spanish) and `/en/` (English).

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

## Quality checks

CI (`.github/workflows/ci.yml`) type-checks and builds the site, checks every
internal link and `#anchor` in the build with [lychee](https://lychee.cli.rs), and
audits the main pages with Lighthouse CI (thresholds in `lighthouserc.json`:
accessibility and SEO fail the build below 95, performance and best practices only
warn below 90). The site is staged at `_site/portfolio/` for both checks so
root-relative links resolve like on GitHub Pages. Dependabot opens monthly grouped PRs for npm and GitHub Actions.

## License

The **code** is MIT-licensed. The **personal content** (photo, texts, CV, project
screenshots and diagrams, share images and brand icons) is © Santiago Nicle, all
rights reserved. See [`LICENSE`](LICENSE) (code) and
[`CONTENT-LICENSE.md`](CONTENT-LICENSE.md) (content) for the exact scope.
