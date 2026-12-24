---
name: Santiago Nicle Portfolio
description: A backend developer's portfolio that reads like a clean 200 OK response.
colors:
  signal: "#157a3e"
  signal-dark: "#4ade80"
  paper: "#f8f8f6"
  paper-dark: "#0d0e10"
  ink: "#131417"
  ink-dark: "#ededea"
  ink-soft: "#5c5f68"
  ink-soft-dark: "#9b9ea8"
  line: "#e3e3de"
  line-dark: "#24262b"
  surface: "#efefeb"
  surface-dark: "#16171b"
  canvas: "#ffffff"
  canvas-dark: "#131313"
  trace: "#5f7a69"
  trace-dark: "#8fa89a"
typography:
  display:
    fontFamily: "Geist, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Geist, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Geist, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.556
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Geist, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  body-sm:
    fontFamily: "Geist, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Geist Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.333
    letterSpacing: "0.12em"
  meta:
    fontFamily: "Geist Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.333
  tag:
    fontFamily: "Geist Mono, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.818
rounded:
  xs: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  phone: "24px"
  full: "999px"
spacing:
  tag-gap: "6px"
  inline-gap: "12px"
  gutter: "20px"
  gutter-sm: "24px"
  heading-gap: "32px"
  section-sm: "64px"
  section: "80px"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "40px"
  button-solid-hover:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.paper}"
  button-ghost:
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "40px"
  button-ghost-hover:
    textColor: "{colors.signal}"
  tag:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.tag}"
    rounded: "{rounded.xs}"
    padding: "2px 8px"
  nav-link:
    textColor: "{colors.ink-soft}"
    typography: "{typography.meta}"
    rounded: "{rounded.md}"
    padding: "6px 8px"
  nav-link-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  icon-button:
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.md}"
    size: "32px"
  diagram-tab:
    textColor: "{colors.ink-soft}"
    typography: "{typography.meta}"
    rounded: "{rounded.full}"
    padding: "5.6px 14.4px"
  diagram-tab-selected:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  shot-frame:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: "4.8px"
---

# Design System: Santiago Nicle Portfolio

## Overview

**Creative North Star: "The 200 OK Response"**

The site behaves like a well-formed API reply: structured, predictable and honest. Content arrives in ruled sections and key/value pairs, in a narrow column that can be scanned in seconds or read in depth. The hero states the idea literally by rendering the profile as the JSON a backend would return.

The mood is precise, calm and candid. Near-neutral paper and ink carry almost everything, and one green marks what is live, actionable or structural. Geist sets the prose; Geist Mono sets the metadata around it. Technical references work as labels and structure, never as costume.

The system rejects three looks: hacker terminal cosplay (mono body text, neon on black, scanlines, fake consoles), SaaS landing gloss (gradients, glassy cards, glowing blobs, big metric tiles) and the animated showpiece portfolio (scroll hijacking, parallax, 3D, long entrance animations).

**Key Characteristics:**

- One narrow reading column (768px) on every page.
- One accent color, used sparingly.
- Sans for reading, mono for metadata.
- Hairline rules and tonal surfaces instead of resting shadows.
- Light and dark themes with equal standing.
- Compact, exact components whose hover states are mostly color changes.

## Colors

A warm-tinted neutral scale with a single green. Tokens ending in `-dark` in the frontmatter are the dark theme's values. In code, both themes share one custom property per role (`--paper`, `--ink`, and so on), swapped by the `.dark` class.

### Primary

- **Signal Green** (#157a3e light, #4ade80 dark): the only accent. It marks the live status dot, section numbers, list markers, the `~/` prefix, JSON string values, prose links, hover states and focus rings. It is also the solid button's hover fill and the text selection color.

### Neutral

- **Paper** (#f8f8f6 light, #0d0e10 dark): the page background, and the text color on filled ink or green.
- **Ink** (#131417 light, #ededea dark): headings, primary text and solid buttons.
- **Soft Ink** (#5c5f68 light, #9b9ea8 dark): secondary prose, dates, captions and resting links.
- **Line** (#e3e3de light, #24262b dark): every border, rule and divider.
- **Surface** (#efefeb light, #16171b dark): tags, inline code, the active navigation item, the profile response panel and media frames.
- **Canvas** (#ffffff light, #131313 dark): the backdrop of architecture diagrams only. Dark mode inverts the diagram image and rotates its hues back, so colors keep their meaning.
- **Trace** (#5f7a69 light, #8fa89a dark): the hero background traces only, always at low opacity.

### Named Rules

**The One Signal Rule.** Signal Green is the only accent. If a screen needs a second accent to make sense, fix its hierarchy instead.

**The Token Rule.** Components never hardcode a color. They read the custom properties, so both themes stay correct.

## Typography

**Display and Body Font:** Geist (400, 500, 600)
**Label and Meta Font:** Geist Mono (400, 500)

Both families are self-hosted through Astro's Fonts API. Geist is neutral and exact, and hierarchy comes from size, weight 600 and slightly tightened tracking. Geist Mono sets the facts: dates, paths, counts, stack items and section labels.

### Hierarchy

- **Display** (600, 3.75rem, line-height 1, -0.03em): the name on the home page. It drops to 2.25rem below 640px. Other page titles use weight 600, -0.02em and 2.25rem to 3rem; project titles use 1.875rem to 2.25rem.
- **Headline** (600, 1.875rem, line-height 1.2, -0.02em): the contact statement, at 1.5rem on small screens. The hero tagline is a lighter relative (500, 1.25rem to 1.5rem, line-height 1.375, -0.01em).
- **Title** (600, 1.125rem, -0.01em): project names in lists and role names in experience.
- **Body** (400, 1rem, line-height 1.625): introductions and summaries. Measure is capped at 576px to 672px.
- **Small Body** (400, 0.875rem, line-height 1.625): highlights, row summaries and captions.
- **Label** (Geist Mono, 500, 0.75rem, 0.12em, uppercase): section headings. Case-study headings are a close variant (0.8rem, 0.08em) prefixed with a green `##`.
- **Meta** (Geist Mono, 400, 0.75rem): dates, periods, navigation and secondary links. Numerals are tabular so columns align.
- **Tag** (Geist Mono, 400, 11px, 20px line): stack items and compact annotations.

### Named Rules

**The Mono Is Metadata Rule.** Geist Mono labels, dates, counts and identifies. Sentences meant for reading are set in Geist.

## Layout

Every page uses one centered column with a maximum width of 768px. Gutters are 20px, rising to 24px from 640px, which is the main layout breakpoint. The header uses 16px gutters below it.

- **Section rhythm:** 80px below each home section and 64px on the about page. The last section closes with 96px.
- **Page top:** 64px, rising to 96px from 640px. The home hero starts at 56px.
- **Section headings:** a hairline below the label with 12px of padding, then 32px before the content.
- **Spec tables:** key/value content uses a fixed label column on wider screens (176px for skills, 112px for project facts). Skills stack on small screens; project facts keep a narrower 88px label column.
- **Project rows:** a 72px date column, flexible content and an arrow, separated by hairlines with 20px of vertical padding. From 640px the end of the period drops under its start so it fits the column; below 640px the period runs on one line above the title.
- **Screenshots:** one column, then two from 640px. Phone screenshots go from two columns to four.
- **Header:** sticky, 56px tall. Home sections use an 80px scroll margin so anchors clear it.

- **Home:** the hero sets the name, the green mono role and a short plain-text list of facts (role sought, location, availability), with the profile photo to their left as one identity block: 160px and as tall as the text from 640px, 64px beside the name alone below it. Experience is compact (role, company, period and one highlight) and Skills lists only the core groups; the About page keeps the full versions. Work, Experience, Skills and About each close with an onward link. The footer on home keeps only "Top", since the contact section sits right above it.
- **About:** from 640px a 192px side column holds the profile photo and the key facts next to the biography. Below 640px the photo sits beside the name and the facts follow the biography.
- **Profile photo:** always `ProfilePhoto`, a head-and-shoulders crop with a hairline border, dimmed to 85% brightness in dark mode.

Faint horizontal segments of random length, like the spans of a distributed trace, sit behind the home hero (`TraceBackground`). They run in 24px rows, gather on the right and fade towards the text; a few use Signal. They are softer below 1024px and hidden below 640px. The pattern is used once, on that hero only.

## Elevation & Depth

Surfaces are flat at rest. Depth comes from hairline borders and the tonal step between Paper and Surface. Shadows appear only on project media: frames lift on hover because they open a viewer, and the enlarged image floats above the page.

The header is the one persistent translucent layer (Paper at 85% with a 12px backdrop blur), so content stays legible as it scrolls beneath. The viewer backdrop is Paper at 94% with a 6px blur.

### Shadow Vocabulary

- **Media Hover** (`box-shadow: 0 18px 40px -24px rgb(0 0 0 / 0.45)`): screenshot, phone and diagram frames on hover. Screenshot and phone frames also rise 2px when motion is allowed.
- **Viewer Image** (`box-shadow: 0 24px 60px -24px rgb(0 0 0 / 0.45)`): the image inside the open viewer.

### Named Rules

**The Flat At Rest Rule.** Nothing casts a shadow at rest on the page. A shadow means project media is being hovered or viewed.

## Shapes

Corners are tight, and their radius follows the job:

- **4px:** tags and inline code.
- **6px:** buttons, navigation items, icon buttons and the copy-email button.
- **8px:** the profile response panel, profile photos and images inside media frames.
- **12px:** screenshot and diagram frames. Phone frames use 24px to echo the device.
- **Fully round:** status dots, diagram tabs, viewer controls and labels attached to project media.

Borders are always 1px. Lists, tables and sections are separated by hairlines, not enclosed in boxes.

### Named Rules

**The Round Means Media Rule.** Fully rounded controls belong to project media and its viewer. Page buttons and tags keep their tight corners.

## Components

Components are compact and exact: small labels, thin borders, tight radii and quick color changes on hover (150ms to 200ms). Every interactive element shares one focus style, a 2px Signal Green outline offset by 3px. There are no form inputs or disabled states in the current system; the one error state is the copy-email failure message.

### Buttons

- **Shape:** gently squared (6px radius), 40px tall with 16px side padding, 0.875rem Geist at weight 500.
- **Solid:** Ink fill with Paper text. Hover changes the fill to Signal Green. It leads a group of actions.
- **Ghost:** transparent with a Soft Ink border and Ink text; Soft Ink keeps the resting border above 3:1 against Paper in both themes, where Line would not. Hover turns the border and text Signal Green.
- **Direction glyphs:** text arrows show where an action goes: `→` onward, `↗` external, `↓` download.
- **Icon button:** 32px square with a Line border and Soft Ink icon, used for the theme toggle. The language switch shares its height, border and hover.

### Tags

- **Style:** Surface fill, Line border, Soft Ink mono text at 11px, 4px radius, 2px by 8px padding, set 6px apart.
- **State:** static. Tags name technologies; they are not filters or links.

### Navigation

- **Brand handle:** `~/santiago-nicle` in Geist Mono with a green `~/`. It types itself once per page change, 75ms per character after a 350ms delay, with a block cursor from 640px. This is a protected brand asset, and it deliberately keeps running under reduced motion because it is short.
- **Links:** mono, 0.75rem (11px on small screens), Soft Ink at rest and Ink on hover. The current page gets Ink text on Surface.
- **Small screens:** links stay inline, without a menu button. Below 640px the contact link becomes a 32px bordered mail icon, like the icon buttons. The handle shortens so it never cuts mid-letter: `~/` alone below 360px, `~/santiago` from 360px to 409px and the full handle from 410px.

### Onward Link

The link that closes a home section and leads to the full version elsewhere (all projects, full experience, all skills, more about me). Geist Mono at 0.75rem, Soft Ink at rest, Signal Green on hover, followed by `→`, 24px below the section content. Every onward link uses this one style.

### Copy Email

Next to the visible email address, a small 6px-rounded mono button with a Line border copies it. It appears only when the Clipboard API exists and announces a localized confirmation in Signal Green, or a failure message in Ink, through a status region; nothing is announced before the copy resolves.

### Section Heading

An uppercase mono label above a hairline, with a green two-digit index on the left (`01`) and an optional bracketed count on the right (`[04]`). The index gives sections a fixed position, as in a specification.

### Project Row

A full-width link with the period (start to end, or the localized "present"), title, a mono context line, summary, up to four technologies as a mono `·` list and an arrow. Short context units such as "Team of 2" never break across lines. On hover the title and arrow turn Signal Green, the hairline darkens to Soft Ink and the arrow moves 4px. There is no card around it. The title is a heading, and its link stretches over the whole row.

### Profile Response

The signature component. The hero profile appears as the JSON body of `GET /developers/santiago-nicle`, with a bordered caption bar and a `200 OK` status whose dot pulses three times on load. Keys are Ink, strings are Signal Green and punctuation is Soft Ink. The markup is a real description list, so it reads correctly without the visual reference.

### Media Frames

Surface frames with a Line border hold screenshots (12px radius, 4.8px padding) and phone captures (24px radius, 6.4px padding). Diagrams sit on Canvas with 16px to 24px of padding and a round expand hint. Every frame is a button that opens the shared viewer.

### Diagram Tabs

Fully rounded mono tabs in a Surface track. The selected tab takes a Paper fill, Ink text and a 1px Line ring. The track scrolls horizontally when it runs out of room.

### Image Viewer

A full-screen dialog with round 44px controls, a mono counter, a caption and zoom for diagrams. It fades in over 180ms while the image area scales from 98% over 220ms. Both animations are off under reduced motion. Below 640px the previous and next buttons sit on either side of the caption, clear of the image; swiping also works.

## Do's and Don'ts

### Do:

- **Do** keep Signal Green (#157a3e light, #4ade80 dark) as the only accent.
- **Do** read every color from the custom properties, and check each change in both light and dark themes.
- **Do** keep page content inside the 768px column, separated by 1px rules.
- **Do** set reading text in Geist, and dates, counts, paths and labels in Geist Mono.
- **Do** keep surfaces flat at rest and reserve shadows for project media.
- **Do** preserve the typed `~/santiago-nicle` handle in the header.
- **Do** keep the 2px Signal Green focus outline with its 3px offset on every interactive element.
- **Do** turn off decorative animation under `prefers-reduced-motion`; the short header handle is the only exception.

### Don't:

- **Don't** drift into hacker terminal cosplay: no mono body text, neon on black, scanlines or added fake consoles.
- **Don't** add SaaS landing gloss: no gradients as decoration, glassy cards, glowing blobs or big metric tiles.
- **Don't** build an animated showpiece: no scroll hijacking, parallax, 3D or long entrance animations.
- **Don't** repeat the trace background outside the home hero.
- **Don't** use fully rounded corners on page buttons or tags; keep them at 6px and 4px.
- **Don't** wrap project rows or experience entries in cards.
- **Don't** reduce the opacity of Soft Ink text to create another text level; at 80% on light Paper its contrast drops to 3.83:1, below the 4.5:1 AA minimum.
