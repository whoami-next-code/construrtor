---
name: "Atelier Monolith — Architecture & Interior Design Studio"
description: "Editorial luxury dark-mode design system for an unbranded contemporary architecture and interior design studio."
---

## Overview

A refined, architectural editorial design system crafted for a luxury architecture and interior design studio without a fixed commercial brand identity (using provisional titles such as *Architecture Studio* and *Interior Design Studio*). The aesthetic evokes international architecture monographs: deep charcoal surfaces, generous negative space, crisp hairline dividers, large-scale photography, and restrained champagne-gold accents.

- **Target audience:** Discerning private residential clients, luxury hospitality developers, and commercial or corporate leaders seeking bespoke architectural direction.
- **Design style:** Contemporary Editorial Minimalism — dark-first surfaces (`#151515`, `#222222`), warm ivory typography (`#F5F3EF`), sand-beige secondary metadata (`#C9B99F`), and disciplined champagne gold (`#B7A181`) reserved exclusively for subtle accents, active states, and micro-details.

## Colors

The palette preserves the five specified studio tones verbatim while establishing accessible contrast-compliant surface and foreground roles for dark-first editorial layouts.

- **Negro carbón (`#151515`):** Primary canvas background (`surface`) and dark ink on warm accents (`on-primary`).
- **Gris oscuro (`#222222`):** Elevated architectural cards, navigation drawers, and form surfaces (`surface-container`).
- **Blanco cálido (`#F5F3EF`):** Primary editorial headings and body text (`on-surface`).
- **Beige arena (`#C9B99F`):** Secondary metadata, architectural captions, and muted descriptions (`on-surface-variant`, `secondary`).
- **Dorado champagne (`#B7A181`):** Used sparingly for primary CTAs, subtle rules, active indicators, and ratings (`primary`, `dorado-champagne`).

```yaml
colors:
  negro-carbon: "#151515"
  gris-oscuro: "#222222"
  blanco-calido: "#F5F3EF"
  beige-arena: "#C9B99F"
  dorado-champagne: "#B7A181"
  surface: "#151515"
  surface-elevated: "#1C1B1B"
  surface-container: "#222222"
  on-surface: "#F5F3EF"
  on-surface-variant: "#C9B99F"
  primary: "#B7A181"
  on-primary: "#151515"
  secondary: "#C9B99F"
  on-secondary: "#151515"
  outline: "#676259"
  outline-variant: "#362F27"
  error: "#DE3730"
  on-error: "#070707"
```

## Typography

A three-voice editorial hierarchy: **Playfair** for monumental serif titles, **Poppins** for clean, geometric sans-serif body copy and navigation, and **Spline Sans Mono** for architectural indices, area measurements, and statistical figures.

Every display and headline level above `32px` includes a `-mobile` counterpart for responsive scaling on `375px–430px` viewports.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair"
    fontSize: 64px
    fontWeight: 500
    lineHeight: 70px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Playfair"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Playfair"
    fontSize: 48px
    fontWeight: 500
    lineHeight: 54px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Playfair"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Playfair"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Playfair"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Playfair"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Poppins"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0.25px
  body-lg:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 300
    lineHeight: 26px
    letterSpacing: 0.1px
  body-md:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 300
    lineHeight: 22px
    letterSpacing: 0.15px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 1.5px
  label-sm:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 2px
  stat-lg:
    fontFamily: "Spline Sans Mono"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: -0.5px
  stat-lg-mobile:
    fontFamily: "Spline Sans Mono"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: -0.25px
  stat-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 1px
```

## Layout & Spacing

A 12-column editorial grid on desktop (`1440px` max-width container with generous horizontal padding) that reflows cleanly to 6 columns on tablet (`768px`) and a single-column rhythm on mobile (`375px–430px`). Generous vertical section spacing creates gallery-like breathing room around photography.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  gutter-2xl: 48px
  section-sm: 64px
  section-lg: 112px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established through **Tonal Layers** (`#151515` base alternating with `#1C1B1B` and `#222222` containers) and **Low-Contrast Hairline Borders** (`outline-variant` `#362F27` and `outline` `#4D463C`). Drop shadows and heavy blurs are avoided to preserve crisp architectural precision; photographic overlays use subtle dark scrims (`#151515` at 55–75% opacity) to guarantee text legibility.

## Shapes

Architectural sharpness: rectangular planes with zero or minimal micro-rounding (`0px` to `4px`) on photography, cards, and inputs, paired with clean hairline borders.

```yaml
rounded:
  none: 0px
  xs: 2px
  sm: 4px
  DEFAULT: 2px
  full: 9999px
```

## Motion & Micro-interaction

Subtle, weighted transitions that evoke physical architectural materials gliding into place. Images scale gently (`1.04x`) on hover inside overflow-clipped frames; text and sections reveal smoothly on scroll without bouncy or excessive motion. Respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.25, 0.1, 0.25, 1)
  image-zoom:
    duration: 600ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  surface-enter:
    duration: 450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Measured, cultivated, and confident — never salesy or generic. Copy is primarily in Spanish, preserving the two requested English editorial statements (*"DESIGNING SPACES. DEFINING EXPERIENCES."* and *"Let's create something extraordinary."*).
- **Provisional identity:** Never invent a commercial studio name, monogram, or definitive logo. Use *"Architecture Studio"* and *"Interior Design Studio"* as provisional typographic wordmarks.
- **Capitalisation:** Sentence case for body and descriptions; uppercase with wide tracking (`label-sm` / `label-lg`) reserved strictly for micro-labels, categories, and architectural indices.
- **Action labels:** Clear, inviting Spanish verb phrases (*"Explorar proyectos"*, *"Conocer el estudio"*, *"Solicitar consulta"*, *"Ver todos los proyectos"*, *"Descubrir proyecto"*).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
