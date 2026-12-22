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
- S17 (F21) Experience summary is capped at 672px; the 14px highlights at 576px.
- S18 (F13) All onward links on home share one style.
- S19 (F20) The ghost button border at rest has at least 3:1 contrast in both themes, using an existing token.
- S20 DESIGN.md describes the result wherever these changes made it inaccurate.
- S21 (parent check of T1) The `context` line in `WorkRow` never splits a short unit such as "Equipo de 2" or "Team of 2" across lines, without overflow at 320px.

## Tasks

- T1 S0-S5: `/impeccable clarify` · gentle-ai-worker (parallel with T2) · commit: b83efc1
- T2 S0,S6-S8: `/impeccable harden` · gentle-ai-worker (parallel with T1) · commit: b3124bf
- T3 S0,S9-S12: `/impeccable distill` · gentle-ai-worker · commit: fd9d387
- T4 S0,S13-S17: `/impeccable layout` · gentle-ai-worker · commit: 5ad3f0a
- T5 S0,S18-S21: `/impeccable polish` · gentle-ai-worker · commit: 2966e7c
- T6 all: verify outputs in the browser, build, detector · parent · done

## Log

- L1 (user, original request): "quiero que funciones de orquestador, lanza subagentes con los comandos y verifica las salidas."
- L2 (user, critique answers): first "Proof and copy (F6, F7, F8)"; scope "All 23 findings"; CV "I'll add the PDFs"; JSON panel "Keep it exactly as is".
- L3 (user, tagline): "Dejar el actual".
- L4 (parent): T1 and T2 verified in headless Chrome, es/en, light/dark, 1280/390/360/320: no overflow, aria-pressed in sync, brand link 32px, no console errors. Found the split "Equipo de / 2", added S21.
- L5 (parent): T3 verified (home 3746 -> 3197px at 1280; About keeps 8 skill groups and full footer). Parent added `id="skills"` on About so the "All skills" link lands there.
- L6 (parent): T4 verified at 1280/390/360/320. Decision: below 360px the brand shows only `~/` so the contact icon fits without shrinking text or targets; first name 360-409px, full handle from 410px.
- L7 (parent): S17 tightened: 672px at 14px still ran ~104 characters; 576px gives ~91, the narrowest measure DESIGN.md allows.
- L8 (parent, T6): build 0 errors, 15 pages. 28 page/theme/width renders: no overflow, no console errors. 44/44 interaction checks (theme state, copy email incl. failure, contact and skills links, client-side navigation). `ProfileResponse.astro` and taglines unchanged. Detector leftovers: 11px tags (deliberate), Astro dev toolbar (not shipped), ~91-character highlight (accepted).
