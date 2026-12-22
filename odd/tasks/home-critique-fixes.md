# Home critique fixes

Apply the findings of the 2026-12-22 home page critique (28/40), one Impeccable command per task.
Finding details: `.impeccable/critique/2026-12-22T15-45-19Z__src-views-homepage-astro.md` (All Findings table).

## Specs

Every spec applies to both locales (es at `/portfolio/`, en at `/portfolio/en/`) and both themes.

- S0 Owner constraints: JSON panel "Keep it exactly as is"; tagline "Dejar el actual"; CV "I'll add the PDFs"; scope "All 23 findings". So F7, F9 and F22 are dropped, F1 is the owner's, and `ProfileResponse.astro` and both taglines must not change. Never invent facts: reuse existing owner copy.
- S1 (F6) Each project row shows its existing `context` as a mono metadata line.
- S2 (F8) The hero shows, under the role and in plain text, the role sought, location and availability, read from `SITE.location`, `copy.seeking` and `copy.availability`.
- S3 (F16) The home About paragraph no longer repeats the intro: use the existing `profile.about[1]`.
- S4 (F14) Project rows show the period: start plus end, or the existing `work.present` string when there is no `endDate`. The date column stays aligned. Machine-readable `<time>` values stay correct.
- S5 (F19) Proyecto 60 tags lead with Supabase, PostgreSQL, Row Level Security in both locales; no tag is added or removed.
- S6 (F4) Next to the visible email address, a button copies the address and announces a localized confirmation; if copying fails nothing false is announced. Works after ClientRouter navigation and with two instances on a page.
- S7 (F18) The theme button exposes its state with `aria-pressed` and a label that reads correctly with it ("Dark theme" / "Tema oscuro"), in sync on load, on click and after ClientRouter navigation.
- S8 (F23) The header brand link's own box is at least 24px tall, with no visual shift.
- S9 (F10) Compact Experience on home shows role, company, period and one line, the existing `highlights[0]`; no summary, no stack. The About page keeps the full entry.
- S10 (F11) Home shows only the core skill groups (Backend, Data, Architecture and messaging, DevOps and infrastructure) and links to the full list on About, which is unchanged.
- S11 (F12) The hero availability chip is removed; the only pulsing dot left in the hero is the panel's. Unused strings are deleted.
- S12 (F15) On the home page the footer drops its GitHub/LinkedIn/Email links, since the contact section sits right above; "Top" stays. Other pages keep the footer unchanged.
- S13 (F2) In `ContactLinks`, the email button is solid when it leads (no work button and no CV); otherwise as today.
- S14 (F3) The home project count equals the number of rows shown.
- S15 (F5) The header shows a Contact link at every width, with no overflow or clipped text at 320, 360 and 390px.
- S16 (F17) The profile photo moves from the home About section to the hero, small, `rounded-lg`, not crowding the name at 320px. The About page keeps its photo.
- S17 (F21) Experience summary and highlights are capped at 672px or less.
- S18 (F13) All onward links on home share one style.
- S19 (F20) The ghost button border at rest has at least 3:1 contrast in both themes, using an existing token.
- S20 DESIGN.md describes the result wherever these changes made it inaccurate.

## Tasks

- T1 S0-S5: `/impeccable clarify` · gentle-ai-worker (parallel with T2) · commit: pending
- T2 S0,S6-S8: `/impeccable harden` · gentle-ai-worker (parallel with T1) · commit: pending
- T3 S0,S9-S12: `/impeccable distill` · gentle-ai-worker · commit: pending
- T4 S0,S13-S17: `/impeccable layout` · gentle-ai-worker · commit: pending
- T5 S0,S18-S20: `/impeccable polish` · gentle-ai-worker · commit: pending
- T6 all: verify outputs in the browser, build, detector · parent · pending

## Log

- L1 (user, original request): "quiero que funciones de orquestador, lanza subagentes con los comandos y verifica las salidas."
- L2 (user, critique answers): first "Proof and copy (F6, F7, F8)"; scope "All 23 findings"; CV "I'll add the PDFs"; JSON panel "Keep it exactly as is".
- L3 (user, tagline): "Dejar el actual".
