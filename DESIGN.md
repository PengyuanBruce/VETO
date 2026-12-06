---
version: alpha
name: VETO Industrial Display System
description: Premium industrial editorial design system for VETO commercial LCD display manufacturing. Cinematic dark hero bands alternate with light engineering grids, copper signal accent, monospaced figures, hairline structure and near-square geometry.
colors:
  primary: "#12171B"
  secondary: "#4C565E"
  tertiary: "#C0762F"
  neutral: "#F4F5F6"
  ink: "#0B0D0F"
  graphite: "#14181C"
  steel: "#1E2429"
  white: "#FFFFFF"
  mist: "#E9ECEE"
  text-subtle: "#646E76"
  on-dark: "#F5F6F7"
  on-dark-muted: "#A3ADB5"
  on-dark-subtle: "#8A949C"
  line-hairline: "#DDE1E4"
  line: "#D3D8DC"
  line-strong: "#B9C0C6"
  line-input: "#7D8790"
  line-dark: "#262C32"
  line-dark-strong: "#3A434B"
  tertiary-hover: "#A8611F"
  tertiary-press: "#8E4F16"
  tertiary-ink: "#8A4E17"
  tertiary-bright: "#E0A063"
  tertiary-wash: "#F6EBDD"
  success: "#1F6B45"
  error: "#A32A20"
typography:
  display-xl:
    fontFamily: Archivo
    fontSize: 76px
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: -0.03em
  display-lg:
    fontFamily: Archivo
    fontSize: 56px
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Archivo
    fontSize: 40px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Archivo
    fontSize: 28px
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Archivo
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Archivo
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Archivo
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Archivo
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
  caption:
    fontFamily: Archivo
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
  label-caps:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0.14em
  nav-link:
    fontFamily: Archivo
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0.02em
  button:
    fontFamily: Archivo
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0.08em
  data-xl:
    fontFamily: IBM Plex Mono
    fontSize: 72px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.02em
    fontFeature: '"tnum" 1'
  data-lg:
    fontFamily: IBM Plex Mono
    fontSize: 44px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: -0.02em
    fontFeature: '"tnum" 1'
  data-md:
    fontFamily: IBM Plex Mono
    fontSize: 26px
    fontWeight: 400
    lineHeight: 1.15
    fontFeature: '"tnum" 1'
  data-sm:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0.02em
    fontFeature: '"tnum" 1'
  table-data:
    fontFamily: IBM Plex Mono
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: '"tnum" 1'
rounded:
  none: 0px
  xs: 2px
  sm: 4px
  md: 6px
  lg: 10px
  full: 9999px
spacing:
  base: 4px
  xxs: 8px
  xs: 12px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  xxl: 64px
  xxxl: 80px
  huge: 96px
  giant: 128px
  container: 1360px
  container-narrow: 880px
  container-text: 680px
  gutter-phone: 20px
  gutter-tablet: 28px
  gutter-desktop: 40px
  grid-columns: 12
  section-y-phone: 64px
  section-y-tablet: 88px
  section-y-desktop: 120px
  section-y-wide: 152px
  header-height: 72px
  header-height-compact: 60px
  control-height: 48px
  touch-target: 44px
  bp-sm: 640px
  bp-md: 768px
  bp-lg: 1024px
  bp-xl: 1280px
  bp-xxl: 1536px
components:
  site-header-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.primary}"
    height: "{spacing.header-height}"
    padding: "{spacing.sm}"
  site-header-overlay:
    backgroundColor: "transparent"
    textColor: "{colors.on-dark}"
  site-header-compact:
    height: "{spacing.header-height-compact}"
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.xs}"
    padding: "{spacing.md}"
    height: "{spacing.control-height}"
  button-primary-hover:
    backgroundColor: "{colors.tertiary-hover}"
    textColor: "{colors.ink}"
  button-primary-active:
    backgroundColor: "{colors.tertiary-press}"
    textColor: "{colors.ink}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.xs}"
    padding: "{spacing.md}"
    height: "{spacing.control-height}"
  button-outline-hover:
    backgroundColor: "{colors.mist}"
  button-outline-dark:
    backgroundColor: "transparent"
    textColor: "{colors.on-dark}"
    typography: "{typography.button}"
    rounded: "{rounded.xs}"
    padding: "{spacing.md}"
    height: "{spacing.control-height}"
  button-outline-dark-hover:
    backgroundColor: "{colors.steel}"
  filter-tab:
    backgroundColor: "transparent"
    textColor: "{colors.secondary}"
    typography: "{typography.label-caps}"
    padding: "{spacing.xs}"
    height: "{spacing.touch-target}"
  filter-tab-active:
    backgroundColor: "{colors.white}"
    textColor: "{colors.primary}"
  search-field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xs}"
    padding: "{spacing.sm}"
    height: "{spacing.control-height}"
  hero-slide:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark}"
  carousel-control:
    backgroundColor: "transparent"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.full}"
    size: "{spacing.touch-target}"
  section-eyebrow:
    typography: "{typography.label-caps}"
    textColor: "{colors.tertiary-ink}"
  section-eyebrow-dark:
    typography: "{typography.label-caps}"
    textColor: "{colors.tertiary-bright}"
  stat-cell:
    backgroundColor: "transparent"
    textColor: "{colors.on-dark}"
    typography: "{typography.data-lg}"
    padding: "{spacing.md}"
  stat-label:
    typography: "{typography.label-caps}"
    textColor: "{colors.on-dark-subtle}"
  series-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xs}"
    padding: "{spacing.md}"
  series-index:
    typography: "{typography.data-sm}"
    textColor: "{colors.tertiary-ink}"
  product-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xs}"
    padding: "{spacing.md}"
  product-card-media:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.none}"
  product-price:
    typography: "{typography.data-sm}"
    textColor: "{colors.primary}"
  product-meta:
    typography: "{typography.caption}"
    textColor: "{colors.secondary}"
  badge-cert:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.secondary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.none}"
    padding: "{spacing.xxs}"
  capability-tile:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
  process-step:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    padding: "{spacing.md}"
  certification-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xs}"
    padding: "{spacing.lg}"
  audit-panel:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.on-dark}"
    padding: "{spacing.lg}"
  industry-tile:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.primary}"
    padding: "{spacing.md}"
  spec-row:
    backgroundColor: "{colors.white}"
    textColor: "{colors.primary}"
    typography: "{typography.table-data}"
    padding: "{spacing.xs}"
  cta-band:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark}"
    padding: "{spacing.huge}"
  footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark-muted}"
    typography: "{typography.body-sm}"
    padding: "{spacing.xxl}"
---

# VETO — Industrial Display System

## Overview

VETO manufactures commercial LCD display hardware in Guangdong and sells to overseas B2B buyers: system integrators, retail and channel distributors, and project procurement teams. The site exists to convert qualified traffic into Alibaba International Station inquiries and to make a 2012-founded factory feel like a credible engineering partner. Every visual decision serves one of those two jobs.

The design direction is **premium industrial editorial**: a dark, cinematic brand surface for the company's capability, and a light, precise engineering catalog for products, specifications, and certification evidence. It reads like the printed technical dossier of a display-technology manufacturer rather than a generic industrial template — no glossy blue gradients, no floating rounded cards, no SaaS illustration language, no stock-team photography.

Three structural ideas carry the identity:

1. **Cinematic dark to engineered light.** Full-bleed dark photographic bands (hero carousel, capability gallery, CTA band, footer) alternate with paper-light specification areas. The contrast between them is the primary depth mechanism — not shadows.
2. **Hairline engineering grid.** Sections are separated by 1px rules, content is aligned to a strict 12-column grid, and data sits in ruled cells and tables. Thin copper rules and monospaced index numbers (`01`, `02`, `03`) mark structure the way a drawing sheet does.
3. **Product photography as the only ornament.** Store photos are white-background product shots. They are presented on clean white plates with a 1px hairline, generous internal air, and no cast shadow, so the hardware — not the UI — carries the color.

Voice is plain, specific and technical: real figures (founded 2012, 4,643 m² facility, 397 products in store, ~80 new models per year, 14 years of export, five major export markets), real certification names, real process steps. The site has no on-site contact form, no published phone number and no published email address; every inquiry action routes to the VETO Alibaba store. The design must never suggest an online form or invent contact details.

Emotional target: **quiet authority**. A buyer should feel they are looking at a supplier that measures what it makes.

## Colors

The palette is graphite, paper and a single copper signal. Roughly 80% of any page is neutral (paper, white, graphite, ink), under 10% is the copper accent, and under 2% is semantic color.

**Primary — Ink (`#12171B`).** The default text color on light surfaces and the base for the darkest bands. Slightly cool, never pure black, so large dark areas stay calm. Body text on paper measures about 16:1.

**Secondary — Slate (`#4C565E`).** Supporting copy, table headers, breadcrumbs, product metadata. Measures about 6.8:1 on paper, so it is safe for 14px text. `text-subtle` (`#646E76`) is the lightest permitted text tone at 12–14px and still clears 4.5:1; it is reserved for captions and unit labels, never for paragraphs.

**Tertiary — Copper Signal (`#C0762F`).** The only chromatic voice in the system. It appears as a 2px rule above section eyebrows, the primary button fill, the active filter underline, and carousel progress. Because the copper fill only reaches about 3.3:1 against paper, it is never used for small text on light backgrounds: text-level accent uses `tertiary-ink` (`#8A4E17`, ~6:1) on light and `tertiary-bright` (`#E0A063`, ~8:1) on dark. Button labels on the copper fill are Ink, not white, which keeps the primary CTA at ~5.2:1.

**Surface ladder.** `paper` (`#F4F5F6`) is the page background for light routes; `white` is reserved for cards, product plates, sticky header and tables so cards separate from the page by tone alone. `mist` (`#E9ECEE`) is the quiet alt surface for zebra rows, industry tiles and disabled states. `ink`, `graphite` (`#14181C`) and `steel` (`#1E2429`) form the dark ladder used for hero, capability strips, audit panel and footer.

**Lines.** `line-hairline` (`#DDE1E4`) draws decorative section rules; `line` (`#D3D8DC`) draws card and table borders; `line-strong` (`#B9C0C6`) draws table headers and dividers that need emphasis; `line-input` (`#7D8790`) is the only border tone dark enough (~3.3:1 on paper) to mark an interactive control boundary such as the product search field. On dark surfaces use `line-dark` (`#262C32`) and `line-dark-strong` (`#3A434B`) instead of translucent white.

**Status.** `success` (`#1F6B45`) is used only for availability statements; `error` (`#A32A20`) only for the empty/error state of product search. Certification marks and audit stamps are rendered in grayscale — never recolor a third-party mark.

**Dark-surface text.** `on-dark` (`#F5F6F7`) for headings and body, `on-dark-muted` (`#A3ADB5`) for supporting copy (~8:1 on ink), `on-dark-subtle` (`#8A949C`) for 12px labels (~6:1). Never place copper text below 14px on a photographic area without a scrim.

**Photographic overlays.** A hero image may carry one linear scrim only: `linear-gradient(90deg, rgba(11,13,15,0.88) 0%, rgba(11,13,15,0.55) 45%, rgba(11,13,15,0.15) 100%)`, plus a bottom scrim of `rgba(11,13,15,0.6)` to 0. This is legibility equipment, not decoration. Two-stop brand gradients, gradient text, and colored glows are out of bounds.

**Accent discipline.** At most two visible copper elements per viewport: typically one CTA and one eyebrow rule. If the current viewport already shows the copper primary button, the eyebrow rule may be Ink instead.

## Typography

Two families, both loaded as variable web fonts: **Archivo** for everything narrative and structural, **IBM Plex Mono** for figures, labels and specification data. Archivo's industrial grotesque proportions hold authority at 76px without becoming a poster; Plex Mono gives measurements and model codes the cadence of a datasheet.

Headlines are **sentence case, medium weight (500), tightly tracked**. Uppercase is reserved for navigation, buttons, eyebrows, badges and table headers — it is a labeling device, not a display device. This separation is what makes the site read editorial rather than automotive-catalogue.

| Level | Use | Size / weight / leading | Tracking |
|---|---|---|---|
| `display-xl` | Home hero slide headline | 76 / 500 / 1.02 | -0.03em |
| `display-lg` | Page mastheads, CTA band headline | 56 / 500 / 1.05 | -0.025em |
| `headline-lg` | Major section titles | 40 / 500 / 1.10 | -0.02em |
| `headline-md` | Sub-section and card-group titles | 28 / 500 / 1.18 | -0.015em |
| `headline-sm` | Card titles, capability names | 22 / 500 / 1.25 | -0.01em |
| `body-lg` | Section intros, About narrative | 19 / 400 / 1.55 | 0 |
| `body-md` | Default body, product titles | 16 / 400 / 1.60 | 0 |
| `body-sm` | Dense descriptions, footer links | 14 / 400 / 1.55 | 0 |
| `caption` | Photo captions, MOQ notes, legal | 13 / 400 / 1.45 | 0 |
| `label-caps` | Eyebrows, filter tabs, badges, table headers | 12 / 500 mono / 1.0 | 0.14em, uppercase |
| `nav-link` | Header and footer navigation | 14 / 500 / 1.0 | 0.02em |
| `button` | All buttons | 14 / 500 / 1.0 | 0.08em, uppercase |
| `data-xl` | Home stat values, single hero figure | 72 / 400 mono / 1.0 | -0.02em, tabular |
| `data-lg` | Stat cells, factory figures | 44 / 400 mono / 1.05 | -0.02em, tabular |
| `data-md` | Timeline years, step numbers | 26 / 400 mono / 1.15 | tabular |
| `data-sm` | Product price, MOQ, index marks | 13 / 400 mono / 1.3 | 0.02em, tabular |
| `table-data` | Specification tables, audit rows | 14 / 400 mono / 1.4 | tabular |

**Rules.** No weight between 500 and 700 is used for text; 600 appears only on the VETO wordmark. Body copy measures 60–72 characters (`container-text` = 680px). Headline line breaks are authored, not left to the browser: two or three lines maximum, never a single orphan word. Numbers always use tabular figures and never letter-space. Units (`m²`, `pcs`, `MOQ`) are set in `label-caps` at 0.14em and sit on the baseline of the figure, not stacked above it.

**Responsive type.** Scale down by breakpoint rather than fluid-shrinking everything: `display-xl` 76 → 60 (≤1279) → 44 (≤1023) → 34 (≤767); `display-lg` 56 → 44 → 34 → 28; `headline-lg` 40 → 34 → 28 → 24; body stays 16–17px on mobile with 1.6 leading. Never reduce body text below 15px, and never below 4.5:1 contrast at any size.

## Layout

**Grid.** A 12-column grid inside a 1360px container, with 40px desktop / 28px tablet / 20px phone gutters and 24px column gaps. Full-bleed photographic bands ignore the container; their text content re-enters it. `container-narrow` (880px) is used for About narrative, certification notes and inquiry guidance; `container-text` (680px) for running prose.

**Spacing scale.** A 4px base with an 8px rhythm: `base 4`, `xxs 8`, `xs 12`, `sm 16`, `md 24`, `lg 32`, `xl 48`, `xxl 64`, `xxxl 80`, `huge 96`, `giant 128`. Component-internal padding uses `xs`–`md`; gaps between cards use `md`–`lg`; heading-to-body gaps use `sm`–`md`.

**Section rhythm.** Default vertical envelope is `section-y-desktop` (120px) with `section-y-wide` (152px) reserved for the hero-adjacent stat strip and the CTA band. Phone reduces to 64px, tablet to 88px. Never apply the same envelope to every band: at least one band per page should be visibly tighter (e.g. the stat strip is 56–64px tall internally; the certification table sits at 88px) so spacing itself carries hierarchy.

**Section heading pattern.** Every light section opens with a hairline across the full container, then a row: eyebrow + copper 2px rule in columns 1–3, `headline-lg` in columns 4–9, and an optional mono index (`01 — 06`) right-aligned in columns 10–12 at `data-sm` in `tertiary-ink`. The hairline is `line-hairline`; on dark bands it is `line-dark`. This repeated rule/eyebrow/index trio is the system's signature.

**Dark/light cadence by route.** The alternation is the page architecture; keep these sequences when composing.

- `/` Home: dark hero carousel (min-height 640px desktop, 520px tablet, 460px phone) → dark stat strip flush to the hero (hairline top, no gap) → light series grid → white About split → dark capability strip (full-bleed) → paper "Why VETO" rule grid → white certification table → paper application industries → ink CTA band → ink footer.
- `/products`: white sticky header → paper masthead with mono result count and group description (no hero image) → sticky filter/search bar on white with a hairline bottom → 4-column product grid → ink CTA band → ink footer. The page stays light end to end so product photos dominate.
- `/about`: dark masthead with `display-lg` and a mono fact row → white story split → paper timeline (ruled, mono years) → white factory data table → dark export-market band → ink footer.
- `/capabilities`: dark masthead → paper capability matrix table → full-bleed dark workshop gallery (3-column, zero radius, 4px gaps) → white numbered process steps → paper QC split (two columns, hairline between) → ink CTA band → ink footer.
- `/certifications`: paper masthead with `display-lg` in Ink → white certificate grid (2×2 at desktop, 2-up tablet, 1-up phone) → graphite audit panel (full-bleed) → paper explanatory prose in `container-narrow` → ink footer.
- `/contact`: paper masthead → split inquiry layout (7 columns guidance + checklist, 5 columns dark Alibaba action panel) → white company-facts table → ink footer. No CTA band repeat, so the dark action panel remains the single focal point.

**Breakpoints.** `bp-sm` 640, `bp-md` 768, `bp-lg` 1024, `bp-xl` 1280, `bp-xxl` 1536. Collapse rules: product grid 4 → 3 (≤1279) → 2 (≤1023) → 1 (≤639); series grid 3 → 2 → 1; capability gallery 3 → 2 → 1; certification grid 2 → 1 (≤639); stat strip 5 cells → 3 + 2 (≤1023) → stacked rows with hairline separators (≤639); About split 6/6 → 5/7 → single column with image first; footer 5 columns → 2 → stacked accordion-free list.

**Touch and interaction sizing.** Every interactive target is at least 44×44 CSS px, including carousel dots, footer links, filter tabs, and the external-link affordance on product cards. Primary and outline buttons are 48px tall. Sticky header is 72px at rest, 60px after 120px of scroll; the compact state keeps the same 44px hit areas.

## Elevation & Depth

The system is **flat with hairline containment**. Depth comes from photography, tonal bands, and 1px rules — not from scale-and-shadow.

| Level | Treatment | Use |
|---|---|---|
| 0 — Canvas | Flat `paper` or `ink` field | Page background |
| 1 — Plate | `white` card on `paper`, 1px `line` border, no shadow | Product, series and certification cards |
| 2 — Band | Full-bleed `graphite`/`steel` against `paper` | Capability strip, audit panel, workshop gallery |
| 3 — Sticky | `white` bar with 1px `line` bottom border and `0 1px 2px rgba(11,13,15,0.06)` only after scroll | Sticky header, sticky filter bar |
| 4 — Overlay | `0 24px 60px -24px rgba(11,13,15,0.35)` plus 1px `line-strong` | Mobile navigation panel and nothing else |

**Prohibitions.** No drop shadows on product or series cards; no hover lift that moves a card more than 2px; no inner glows, bevels, frosted glass, or ambient colored shadows. On dark bands, separation is achieved with `line-dark` hairlines and the `graphite`→`steel` step, never with borders lighter than `line-dark-strong` (which would read as a wireframe).

**Photographic depth.** Hero imagery receives a scrim so headline contrast stays at or above 7:1 against the darkest 10% of the image and 4.5:1 at the lightest edge behind text. Never brighten hero photos to make text fit — move the scrim instead.

**Focus.** Visible focus is mandatory and identical everywhere: a 2px solid ring in `tertiary-ink` with a 2px offset on light surfaces, and `tertiary-bright` with a 2px offset on dark surfaces. Focus is never removed for mouse users; `:focus-visible` may suppress the ring only for pointer-initiated clicks on non-input elements.

## Shapes

Geometry is **near-square and engineered**. The default corner is `rounded.xs` (2px) — enough to prevent a razor edge on screens, not enough to read as a rounded card. Bands, images, tables, gallery tiles and photo plates use `rounded.none` (0). `rounded.sm` (4px) is permitted only on the search field's inner clear button. `rounded.full` exists solely for circular elements: carousel dots, the sticky-header menu toggle, and status dots. There are no pill buttons anywhere.

Images carry their own aspect ratios and are never cropped into circles: hero slides 21:9 desktop / 16:9 tablet / 4:5 phone (with the subject held in the left safe area); section photography 3:2; workshop gallery tiles 4:3; product photos 1:1 on a pure white plate with 8% internal padding; series cards 4:3 with a 1px hairline separating image from caption. Certification marks are contained in a 96×96 box, grayscale, `object-fit: contain`, no frame.

Rules and dividers are 1px; the copper signal rule is 2px and never longer than 48px. Arrows and external-link cues are 1.5px-stroke monoline SVG icons at 16px, using `currentColor` — never emoji and never filled icon sets.

## Components

### Navigation

Light pages use `site-header-light`: white, 72px, 1px `line` bottom border, VETO wordmark at left in Archivo 600 with 0.22em tracking, six `nav-link` items centered-left, and a `button-primary` "Get a Quote" at right. On the home hero, the header is `site-header-overlay` (transparent, `on-dark` links) and transitions to the light sticky state after 120px of scroll, shrinking to `site-header-compact` (60px). Link hover draws a 1px `tertiary` underline 6px below the baseline over 180ms; the active route keeps that underline in `primary`. Mobile: 44×44 menu toggle, full-screen `ink` panel with `headline-md` links separated by `line-dark` hairlines, and the primary CTA pinned at the panel bottom.

### Hero carousel

Full-bleed `hero-slide` on `ink`, three slides: factory capability, product series, certifications. Each slide holds one real photograph, a `label-caps` eyebrow with a 2px copper rule, a `display-xl` headline of at most three lines in `on-dark`, a 19px `on-dark-muted` supporting line of at most 18 words, and at most two actions (`button-primary` + `button-outline-dark`). Content sits in the left 7 columns with a 40px inset from the container edge; a mono slide index `01 / 03` sits bottom-right in `on-dark-subtle`. Controls are 44px `carousel-control` circles with a 1px `line-dark-strong` border and a 1px progress hairline along the bottom edge that fills with `tertiary` over the slide duration. Crossfade 700ms `cubic-bezier(0.16, 1, 0.3, 1)`, 6.5s autoplay, paused on hover, focus, or when `prefers-reduced-motion` is set (in that case, no autoplay and instant cuts).

### Section heading and eyebrow

Compose as described in Layout: hairline, copper rule + `section-eyebrow`, `headline-lg`, optional mono index. On dark bands swap to `line-dark` + `section-eyebrow-dark` + `on-dark` and place the index in `on-dark-subtle`. The eyebrow text is always a factual category ("Manufacturing", "Certification", "Product groups"), never a slogan.

### Stat strip

Directly attached to the hero: `graphite` band, five ruled cells separated by 1px `line-dark`, each with a `data-lg` value in `on-dark`, a `label-caps` label in `on-dark-subtle`, and an optional one-line `caption` in `on-dark-muted`. Values are the real facts only: 2012 (founded), 4,643 m² (facility), 397 (products in store), ~80 (new models per year), 14 years (export experience), 5 (major export markets). Units are set in the label, not glued to the numeral. On phone, cells stack with a hairline between rows and numerals drop to `data-md`. Never animate counters on this strip — the numbers are evidence, not a show.

### Series card

White `series-card` on paper, 1px `line` border, `rounded.xs`, zero shadow, 4:3 image plate at the top with `product-card-media`, then `md` padding: mono `series-index` (e.g. `01`), `headline-sm` series name, one 14px `secondary` line naming the display type and typical size range, and a 44px-high "View products" link with a 16px arrow. Hover: the image scales to 1.02 inside its clipped plate over 400ms and the border becomes `line-strong`; nothing else moves. Used 6–8 across on `/` (3 columns desktop, 2 tablet, 1 phone) and as the group header for `/products?group=` deep links.

### Product card and catalog controls

`product-card`: white, 1px `line`, `rounded.xs`, no shadow, entire card wrapped in one external link to the Alibaba listing. Structure: 1:1 white media plate with 8% padding → `label-caps` group tag in `secondary` → product title in `body-md` (max two lines, truncated) → `product-price` (mono, price range as supplied) and `product-meta` MOQ on a shared baseline → a row of `badge-cert` marks (ISO 9001, CQC, RoHS where applicable) → a bottom hairline and a 44px "View on Alibaba" row with a 1.5px external-link glyph. Hover: border `line-strong`, image scale 1.02, arrow shifts 2px; never change the card's background or add shadow.

Catalog bar on `/products`: white, sticky beneath the header, 1px `line` bottom. Left: horizontally scrollable `filter-tab` row (All + groups), 44px tall, active tab `filter-tab-active` with a 2px `tertiary` underline and `primary` label; inactive tabs `secondary`, hover to `primary`. Right: `search-field` at 280–360px with a 16px magnifier glyph and `line-input` border, focus ring per Elevation. Below the bar, a `caption` result count in `secondary` with a mono number ("397 products") and the active group name. Grid gaps 24px; cards align to the 12-column grid (3 cards = 4 columns each). Empty state: `headline-sm` "No products in this group", one 14px line, and an outline button back to all products — no error red.

### Capability, workshop and process blocks

Capability matrix on `/capabilities`: a ruled table with `label-caps` headers on `mist`, `table-data` cells, alternating white rows, and a `steel` header band when the table sits on a dark section. Never wrap the table in a card; let it sit on the paper field with hairlines only.

Workshop gallery: full-bleed `ink` band with a 3-column grid, 4px gaps, 4:3 photos at `rounded.none`, and a `caption` in `on-dark-subtle` under each image. Hover dims the image to 92% brightness over 250ms and reveals the caption at full `on-dark`; no overlays, no plus icons.

Process steps: numbered `01`–`06` in `data-md` `tertiary-ink`, `headline-sm` step name, one 14px description, separated by vertical `line-hairline` rules on desktop (3×2 grid) and horizontal rules on mobile. `process-step` has no background — the numbering and rules carry the structure.

QC split: 6/6 columns, a 3:2 photograph on the left with a `caption`, a ruled checklist on the right where each line is a 1px `line-hairline` row with a 16px check glyph in `primary` and a `body-sm` description. This is the one place a list may use check glyphs; they are monoline, never emoji.

### Certification card and audit panel

`certification-card`: white, 1px `line`, `rounded.xs`, `lg` padding, minimum height 280px. Layout: 96×96 grayscale mark top-left, `label-caps` certificate code in `secondary` at top-right, `headline-sm` certificate name, 14px `secondary` scope line (two lines max), and a bottom hairline with a `data-sm` reference/period in `tertiary-ink` where the certificate supplies one. No colored frames, no trophy icons, no "100% certified" claims.

Audit panel: full-bleed `graphite` band with an `audit-panel` block in `container-narrow`. Left column `label-caps` "On-site audit" in `tertiary-bright`; right column `headline-md` audit statement, 16px `on-dark-muted` explanation of what the audit covered, and a ruled two-column fact list (`table-data` values, `label-caps` labels) for auditor, scope and date. A 1px `line-dark-strong` frame is allowed here as the only boxed element in the system.

### Application industries

Six `industry-tile`s on `mist`, `rounded.none`, `md` padding, each with a 24px monoline line-art glyph in `primary`, a `headline-sm` industry name, and a 14px `secondary` line naming a typical deployment (retail signage, control rooms, transport terminals, education, hospitality, exhibition). 3 columns desktop, 2 tablet, 1 phone, 1px gaps so the tiles read as one ruled field rather than six floating cards. Hover changes the tile to `white` and the glyph to `tertiary-ink`.

### Inquiry CTA band

Full-bleed `ink` band, `huge` vertical padding, 12-column grid: `display-lg` headline in `on-dark` spanning 7 columns, one 19px `on-dark-muted` supporting line, and a right-aligned action group (`button-primary` + 44px text link with arrow) in 4 columns. A 2px `tertiary` rule caps the band's top edge, aligned to the container, 48px wide. This band appears once per page maximum, immediately before the footer.

### Contact / Alibaba action panel

On `/contact`, the right 5 columns hold a `graphite` panel with `lg` padding containing: `label-caps` "Inquiry channel" in `tertiary-bright`, `headline-md` in `on-dark`, one explanatory line in `on-dark-muted` stating that all quotation requests are handled through the VETO Alibaba store, then two stacked full-width 48px actions — `button-primary` "Contact Supplier" and `button-outline-dark` "Chat Now" — each with a 16px external-link glyph and `rel="noopener"`. A 1px `line-dark` rule separates them. Below, a `caption` in `on-dark-subtle` noting that the store opens in a new tab. No email field, no phone number, no form, no map, no invented address beyond the published company facts.

The left 7 columns hold the guidance: `headline-md` "What to include in your inquiry", a ruled checklist (display size and brightness, installation environment, quantity and target schedule, certification or interface requirements), and a white `spec-row` company-facts table (legal name, founded, facility area, product range, main export markets). Facts use `table-data`; labels use `label-caps` in `secondary`.

### Footer

`ink`, `xxl` padding, 1px `line-dark` top rule. Five columns: wordmark + one 14px `on-dark-muted` positioning line + "Since 2012" in `data-sm`; Products (six series links); Company (About, Capabilities, Certifications, Contact); Store (all links external to Alibaba, with glyphs); Facts (founded, facility, markets in `table-data`). Link hover: `on-dark` with a 1px `tertiary` underline. Bottom bar: 1px `line-dark` rule, `caption` copyright in `on-dark-subtle`, and a right-aligned "All inquiries via Alibaba International Station" note. No newsletter input, no social icons beyond the store link.

### Motion and interaction discipline

Motion is **structural, brief and once-only**. Define these values as implementation constants; the token schema has no motion group, so they are specified here.

- Micro-interaction (hover, focus, tab switch): 180ms, `cubic-bezier(0.2, 0, 0, 1)`. Permitted changes: border color, underline width, image scale to 1.02, 2px arrow shift.
- Entrance reveal: 600ms, `cubic-bezier(0.16, 1, 0.3, 1)`, 16px rise + opacity 0→1, triggered once at 15% viewport intersection, staggered 60ms across a row and capped at five items.
- Carousel: 700ms crossfade, 6.5s hold, progress hairline tied to hold duration.
- Header state change: 200ms height and color transition.
- Never: parallax, scroll-jacking, marquees, counters that count up, hover scale above 1.02, animated gradients, bouncy easing.
- `prefers-reduced-motion: reduce` removes all reveals, autoplay and transitions except a 1ms instant state change; content must be fully visible without motion.

## Do's and Don'ts

- Do keep the dark-to-light alternation: at least one full-bleed dark band on every page, and never three consecutive light sections without a rule or tone change.
- Do let white-background product photography sit on `white` plates with 1px `line` borders and no shadow; the product is the color.
- Do set every measured value (year, area, count, price, MOQ, certificate code) in `IBM Plex Mono` with tabular figures.
- Do use the hairline + copper rule + eyebrow + mono index heading pattern consistently; it is the page's signature.
- Do hold normal text at 4.5:1 or better and all interactive targets at 44×44 CSS px, including external-link rows and carousel dots.
- Do route every inquiry action to the VETO Alibaba store with a visible external-link glyph and `rel="noopener"`; open in a new tab and say so.
- Do keep sentence-case headlines at weight 500; reserve uppercase for labels, buttons, nav and badges.
- Don't use blue-purple gradients, indigo accents, glassmorphism, or colored glow shadows.
- Don't round cards beyond 2px, use pill buttons, or stack shadowed cards on tinted gradients.
- Don't put copper text below 14px on paper; switch to `tertiary-ink` for text and keep `tertiary` for rules and fills.
- Don't invent metrics, testimonials, client logos, addresses, phone numbers, emails, or certifications beyond the supplied facts (2012, 4,643 m², 397 products, ~80 new models/year, 14 years export, five major markets; ISO 9001, CQC, RoHS, TÜVRheinland on-site audit).
- Don't add an on-site form, chat widget, map, or WhatsApp float; the two Alibaba entry points are the only contact mechanism.
- Don't use emoji, filled icon packs, or decorative illustrations; icons are 1.5px monoline SVG at 16–24px in `currentColor`.
- Don't animate counters, add parallax, or reveal content twice; one quiet entrance per section is enough.
- Don't place text directly on a busy photograph without a scrim, and don't brighten a photo to fix contrast.
