# Project media: screenshots and architecture diagrams

Add real screenshots and PlantUML architecture diagrams to the project case studies,
with a fluid gallery/lightbox interaction, in both locales.

## Specs

- S1 "Mover estas imágenes al directorio correspondiente, renombrarlas y ordenarlas con el criterio que prefieras." (images-app-finanzas, images-gestion-neumaticos, images-proyecto-60)
- S2 "Insertarlas en el portfolio. Poner foco en el diseño para que visualmente se vea bien y la interacción con las mismas sea fluida."
- S3 Hotel project: architecture diagram instead of screenshots — user: "Sí, solo el diagrama" (tp-dan-2025/docs/componentes-arquitectura.puml).
- S4 Tire project diagrams: "Componentes y conectores (02), Vista de módulos (03), Despliegue (04), Contexto (01)" (deployment labeled as planned).
- S5 Proyecto 60 privacy: "Difuminar datos sensibles y publicar" (email, GPS coordinates, CUIT, phone, addresses).
- S6 Other data: "no ocultes nada, creo que es todo de prueba. Los datos de finanzas si son reales pero nadie sabe, podrían ser de prueba" — nothing else is redacted.

- S7 Bug: "Si abrimos las capturas de un proyecto se ve todo bien, pero si nos dirigimos a otro proyecto e intentamos abrir las capturas no te deja, tenes que actualizar la pagina. Probar en el navegador."
- S8 "Quizás se verían mucho mejor si en modo oscuro, se verían en modo oscuro efectivamente, pero no se si esto es posible. Sino están bien."
- S9 "en los diagramas de arq de gestion de neumáticos quites el de despliegue porque no sabemos si va a ser así finalmente y ordena los otros de la siguiente manera: contexto, componentes, modulos."

## Tasks

- T1 S1,S3-S6 — move/rename/curate screenshots, redact Proyecto 60, render diagrams to SVG — inline — commit: 70720e9
- T2 S2-S4 — gallery, lightbox and diagram components wired into the work detail page, both locales, docs — inline — commit: f2d991c
- T3 all — build (0 errors) + headless Chrome screenshots light/dark, desktop/mobile; fixed dark diagram tone, duplicate heading, stale P60 note — inline — commit: f2d991c

- T4 S7 — lightbox and diagram tabs survive ClientRouter navigation; reproduce in headless Chrome first — gentle-ai-worker — commit: aecbaf7 (RED 13/29 pass, GREEN 36/36 in headless Chrome)
- T5 S8,S9 — dark-mode diagrams, drop deployment diagram, reorder — inline — commit: bb85490

## Log

- L1 (user, original request): "En los siguientes directorios: images-app-finanzas images-gestion-neumaticos images-proyecto-60 que corresponde a las capturas de los proyectos para agregar en el portfolio. Mover estas imágenes al directorio correspondiente, renombrarlas y ordenarlas con el criterio que prefieras. Insertarlas en el portfolio. Poner foco en el diseño para que visualmente se vea bien y la interacción con las mismas sea fluida. Para el proyecto de gestion de hoteles me parece que no interesa tanto las capturas, podría ser más util un gráfico de su arquitectura pero dame tu opinión. Para el proyecto de gestión de neumáticos también tengo diagramas de arquitectura, pero habría que ver cómo los podríamos integrar para que quede visualmente bien (todos los diagramas los tengo en formato .puml)"
- L2 Answers recorded in S3-S6. The finance answer selected "Ocultar montos" but the text says "no ocultes nada"; text wins.
- L3 Curation (agent's call per S1): dropped empty states, near-duplicates and login pages. Unused/unredacted originals stay out of the repo (root folders are untracked).
- L4 Diagrams are rendered with the PlantUML jar from the VS Code extension (Graphviz OK) and committed as SVG; sources stay in their repos.
- L5 Visual check found: white SVG box on dark canvas, duplicate 'Architecture' heading on the hotel page, P60 note 'Pronto se sumarán capturas' — fixed before commit.
- L6 (user): "Encontré un bug. Si abrimos las capturas de un proyecto se ve todo bien, pero si nos dirigimos a otro proyecto e intentamos abrir las capturas no te deja, tenes que actualizar la pagina. Probar en el navegador. Los diagramas de arquitectura se ven bien me gusta. Quizás se verían mucho mejor si en modo oscuro, se verían en modo oscuro efectivamente, pero no se si esto es posible. Sino están bien. Lo unico que te voy a pedir es que en los diagramas de arq de gestion de neumáticos quites el de despliegue porque no sabemos si va a ser así finalmente y ordena los otros de la siguiente manera: contexto, componentes, modulos."
- L7 Cause found by reading: BaseHead renders <ClientRouter />; Lightbox and ArchitectureDiagrams scripts bind once to the first page's DOM.
