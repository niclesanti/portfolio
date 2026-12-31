# src/assets/projects

Screenshots and architecture diagrams for the work case studies, one folder per
project slug (same name as `src/content/work/<lang>/<slug>.md`).

- `NN-<screen>.png`: desktop screenshots, in gallery order (the first one is the cover).
- `mobile-NN-<screen>.png`: mobile screenshots, shown as phone frames.
- `diagrams/*.svg`: architecture diagrams rendered from PlantUML.

Captions, alt text and ordering live in `src/data/projectMedia.ts`, per locale.
Astro optimizes the PNGs at build time; keep the sources at their original size.

## Privacy

Screenshots must not expose personal or client data. The Proyecto 60 shots have
emails, GPS coordinates, CUITs, phone numbers and street addresses pixelated.
Redact before copying a new screenshot here; the unredacted original never enters the repo.

## Regenerating the diagrams

The `.puml` sources live in each project's repository:

| Diagram | Source |
| --- | --- |
| `tire-asset-management/diagrams/01-context.svg` | `gestion-activos-neumaticos/docs/Arquitectura/01-contexto.puml` |
| `tire-asset-management/diagrams/02-components-connectors.svg` | `.../02-vista-cyc.puml` |
| `tire-asset-management/diagrams/03-modules.svg` | `.../03-vista-modulos.puml` |
| `tire-asset-management/diagrams/04-deployment.svg` | `.../04-vista-despliegue.puml` |
| `hotel-microservices/diagrams/architecture.svg` | `tp-dan-2025/docs/componentes-arquitectura.puml` |

Render with PlantUML (needs Java and Graphviz) and copy the result here:

```
java -jar plantuml.jar -tsvg -charset UTF-8 <file>.puml
```

The output name follows the `@startuml <name>` id, not the file name.
Without Graphviz, add `-Playout=smetana` (pure-Java layout; `04-deployment.svg` was rendered that way).

Keep the white background: dark mode inverts the diagrams with a CSS filter.
