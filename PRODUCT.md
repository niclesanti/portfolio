# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two primary audiences with equal weight:

- **Recruiters and HR** screening a candidate. They skim the home page to learn the role, stack, location and availability, and to find the CV and contact details.
- **Technical leads and engineers** judging depth before an interview. They read the project pages for the problem, the decisions, the trade-offs and the outcome.

Spanish-speaking readers in LATAM are the default audience; English readers are served under `/en/`.

## Product Purpose

The personal portfolio of Santiago Nicle, a backend developer (Java and Spring Boot) in Santa Fe, Argentina, who is seeking backend or full stack roles. It shows how he analyzes, designs, secures and ships systems.

Success means a recruiter can confirm fit and get in touch quickly, and a technical lead finds enough reasoning in the projects to want a conversation.

## Positioning

- **Reasoned architecture decisions:** alternatives, costs and trade-offs are explained, such as choosing a modular monolith over microservices on purpose.
- **End-to-end ownership:** from client interviews and domain analysis to data modeling, security, CI and deployment.

Real users and the directed AI-assisted workflow are supporting facts, not the lead message.

## Operating Context

- Static site on GitHub Pages at `https://niclesanti.github.io/portfolio/`, served from the `/portfolio` sub-path and deployed on every push to `main`.
- Pages: home, about, work index, work detail and 404. Work detail pages include screenshots, architecture diagrams and a shared image viewer.
- Outbound paths: email, GitHub, LinkedIn, public project repositories and a CV download.

## Capabilities and Constraints

- Every content change ships in both Spanish (root) and English (`/en/`).
- Minimal, fast and static: no new runtime dependencies or client-side frameworks unless the owner asks.
- Light and dark modes are both supported.
- The CV download appears for a locale only when its PDF exists in `public/cv/`.
- Personal and client data must be redacted from screenshots.
- The Proyecto 60 repository and the Personal Finance Manager's public URL are private on purpose; do not link to them.

## Brand Commitments

- Name: Santiago Nicle. Role: Backend Developer · Java & Spring Boot.
- The `~/santiago-nicle` typed terminal handle in the header is a brand asset and must be preserved.
- Voice: a backend engineer's, emphasizing architecture, reliability, performance, data, scalability, observability and trade-offs.

## Evidence on Hand

- Profile, experience, education and skills: `src/data/profile.ts`. Identity copy: `src/site.config.ts`.
- Four project write-ups per locale in `src/content/work/`:
  - Tire Asset Lifecycle Management: real client and final degree project (featured).
  - Proyecto 60: MVP in production with 4 pilot users (featured).
  - Personal Finance Manager: in production, used by family and friends.
  - Hotel Management microservices: academic project.
- Screenshots and architecture diagrams: `src/assets/projects/`. Profile photo: `src/assets/foto-perfil.png`.
- Not available: CV PDFs, testimonials, press and business-impact metrics. Do not fabricate them, or any employers, projects or figures.

## Product Principles

1. **Serve the skim and the deep read.** The home page answers fit quickly; project pages reward technical scrutiny.
2. **Show the reasoning, not just the stack.** Explain the problem, the decision, the trade-off and the outcome.
3. **Make ownership explicit.** State what Santiago did himself and what the team did.
4. **Claim only what is true.** Label academic, client, pilot and personal work accurately.
5. **Let the site demonstrate the engineering.** Speed, simplicity and accessibility are part of the evidence.

## Accessibility & Inclusion

Target WCAG 2.2 AA in both themes and both languages, including keyboard use and reduced-motion preferences. This is a target; current conformance has not been audited.
