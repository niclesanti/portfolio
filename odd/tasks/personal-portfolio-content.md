# Personal portfolio content

Replace the starter placeholders with Santiago Nicle's real profile, experience and projects,
bilingual (EN at `/`, ES at `/es/`), deployed to GitHub Pages at `niclesanti.github.io/portfolio`.
Source material: interview rounds 1-3 (Log), `CV-Nicle-Santiago.md`, `resumen-pasantia-sicura.md`, public repos.

## Specs

- S1 Language: "Bilingüe (EN/ES)". English is the default locale at `/`, Spanish under `/es/`, with a language switch.
- S2 Positioning: title "Backend Developer · Java & Spring Boot"; tagline "Diseño sistemas robustos, mantenibles y escalables a futuro que resuelven problemas operativos reales."; target "Rol Full Stack con foco backend".
- S3 Availability: "full-time a partir de cualquier momento, puede ser remoto, híbrido o presencial. Si es presencial debe ser en Ciudad de Santa Fe, Santa Fe, Argentina o Rosario, Santa Fe, Argentina."
- S4 Public contact: "email, github, linkedin" — no phone.
- S5 CV download button: "Sí" (PDF provided later; the button appears once the file exists).
- S6 Photo in About: "si agregar foto sobre mi: @foto-perfil.jpg". No personal-interests line: "No".
- S7 Projects, in this order: Neumáticos ("mi proyecto más fuerte"), Proyecto 60 (Sicura, private repo, may be named publicly, pentest may be mentioned), Finanzas personales ("Diciembre 2025 - Marzo 2026", in production, do not expose its public URL), TP DAN (no coverage figure: "No menciones igual lo de la cobertura"). Neumáticos client stays anonymous.
- S8 AI workflow framed as a process the developer directs, not as "AI writes the code"; include Gentle Shell / ODD / Engram / codebase memory / Jira MCP / GitHub CLI for Neumáticos and the SDD harness for Proyecto 60.
- S9 Experience: Sicura internship Sep-Dec 2026 (finished), only dev plus a tech lead; MVP in production with 4 pilot users; 3 roles.
- S10 Education: UTN FRSF ISI, only the final project pending ("estimado para Mayo de 2027"), average 8.05; technical school 2018. English: "Social English Institute", B1 this year. Learning: AI agents, AWS (certification goal).
- S11 Hosting: "niclesanti.github.io/portfolio" via GitHub Pages.
- S12 Do not invent experience, employers, metrics or projects. Neumáticos metrics are only those verified in the repo (develop): ~750 tests, 85% branch-coverage gate, 34 endpoints, 24 Flyway migrations, 8 domain modules.

## Tasks

- T1 S1,S11 — i18n + base-path foundation — inline — commit: e18406d
- T2 S2-S6,S9,S10 — profile data, home and about pages, photo, CV button — inline — commit: e18406d
- T3 S7,S8,S12 — work collection per locale, four project write-ups — inline — commit: e18406d + 183cb73
- T4 S11 — GitHub Pages deploy workflow, robots/sitemap URL, docs (Risk: item 5) — inline — commit: 3d3ad48
- T5 all — independent verify (Risk: item 5) — gentle-ai-verify: S1,S3-S12 PASS, S2 partial fixed — commit: 1ad8e77

## Log

- L1 (user, original request): "Objetivo: Integrar información sobre mi en el portfolio. Quiero que hagas de "entrevistador" conmigo y me solicites toda la información sobre mí que necesitemos para completarla en la web. [...] quiero que vayamos descubriendo la información hasta obtener un portfolio profesional, simple y moderno que capte la atención de reclutadores. [...] quiero que se vea formal, profesional y que contenga toda la información útil que se suele incluir en estos documentos."
- L2 Interview rounds 1-3 answered in chat; decisions quoted in Specs. Draft content approved; user chose "Sí, implementá todo" and URL "niclesanti.github.io/portfolio".
- L3 Assumption to confirm at close: TP DAN period shown as 2025 – Aug 2026 (README: "2025 (finalizado agosto 2026)").
- L4 Visual material (screenshots) deferred by the user.
- L5 Verify findings: A1 target role missing (fixed), A2 404 language switch to missing page (fixed), A3 demos weekly (CV) vs bi-weekly (internship summary) — ask owner, A4 = L3.
- L6 (user): "las demos eran semanales" — Sicura demos changed to weekly.
