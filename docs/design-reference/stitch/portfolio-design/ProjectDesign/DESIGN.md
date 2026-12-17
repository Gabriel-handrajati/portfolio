---
name: Editorial Bento
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0edec'
  surface-container-high: '#ebe7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#444656'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#757688'
  outline-variant: '#c5c5d9'
  surface-tint: '#3045f2'
  primary: '#1e35e7'
  on-primary: '#ffffff'
  primary-container: '#4054ff'
  on-primary-container: '#ecebff'
  inverse-primary: '#bdc2ff'
  secondary: '#475b9c'
  on-secondary: '#ffffff'
  secondary-container: '#a2b6fe'
  on-secondary-container: '#314586'
  tertiary: '#4f5359'
  on-tertiary: '#ffffff'
  tertiary-container: '#676b71'
  on-tertiary-container: '#e9ecf3'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dfe0ff'
  primary-fixed-dim: '#bdc2ff'
  on-primary-fixed: '#000964'
  on-primary-fixed-variant: '#0021dc'
  secondary-fixed: '#dce1ff'
  secondary-fixed-dim: '#b5c4ff'
  on-secondary-fixed: '#00164e'
  on-secondary-fixed-variant: '#2e4383'
  tertiary-fixed: '#dfe2e9'
  tertiary-fixed-dim: '#c3c7cd'
  on-tertiary-fixed: '#181c21'
  on-tertiary-fixed-variant: '#43474d'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 68px
    letterSpacing: -0.03em
  display-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 44px
    fontWeight: '600'
    lineHeight: 50px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  title-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  title-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 2rem
  space-xl: 3.5rem
---

## Brand & Style

This design system powers a modern editorial personal portfolio for a software developer. It is built for engineering leaders, technical founders, and design-conscious collaborators who value both architectural rigor and visual restraint. The interface should evoke quiet confidence, technical precision, and editorial clarity.

The visual language blends **Contemporary Editorial Minimalism** with **Bento Grid** modularity:
- **Editorial Hierarchy:** Oversized, tight-tracked display typography establishes narrative authority, balanced by generous whitespace and disciplined alignment.
- **Structured Modularity:** Content is organized into crisp, asymmetric Bento Grid cards that surface projects, technical capabilities, and metadata without visual clutter.
- **Tonal Transitions:** A light, airy primary canvas shifts smoothly into deep blue editorial sections to signal major narrative chapters, case study highlights, or contact moments.

## Colors

The palette pairs a cool, architectural light-mode foundation with an electric cobalt accent and deep navy-blue chapter breaks.

- **Canvas & Surfaces:** Use `#E8EBF2` as the primary page background, `#F5F6FA` for secondary recessed regions, and `#FFFFFF` for elevated Bento cards and interactive surfaces.
- **Text Hierarchy:** Use `#141414` for primary headings and body copy, and `#64748B` for secondary descriptions, timestamps, and supporting metadata.
- **Primary Accent (`#4054FF`):** Reserve for primary CTAs, active navigation states, key links, and subtle hover highlights.
- **Deep Blue Sections (`#092363`):** Use as a full-bleed section background for featured work or footer transitions. Within these sections, invert primary text to `#FFFFFF`, secondary text to `#CBD5E1`, and card surfaces to translucent or elevated navy tones.

## Typography

Three distinct typefaces separate narrative voice, reading comfort, and technical metadata:

- **Display & Headlines (`Space Grotesk`):** Used for hero statements, section titles, and Bento card headers. Apply tight negative letter-spacing (`-0.02em` to `-0.03em`) to reinforce an editorial magazine feel. Switch to `display-lg-mobile` and `headline-lg-mobile` below `768px`.
- **Body & Navigation (`Inter`):** Used for long-form case study prose, descriptions, and top-level navigation. Keep line lengths between 60–72 characters for optimal readability.
- **Technical Metadata (`JetBrains Mono`):** Used for project index numbers (`01`, `02`), stack tags, dates, and status indicators. Render `label-sm` in uppercase for micro-labels and category eyebrows.

## Layout & Spacing

This design system uses a **12-column fluid grid** with generous breathing room, capped at a `1280px` maximum container width on large displays.

- **Desktop (`>= 1024px`):** 12 columns with `1.5rem` gutters and `2rem` outer margins. Bento Grid modules span 4, 6, 8, or 12 columns to create asymmetric editorial rhythm.
- **Tablet (`768px – 1023px`):** 8 columns with `1.25rem` gutters and `1.5rem` outer margins. Multi-column Bento rows reflow into 2-column pairs.
- **Mobile (`< 768px`):** 4 columns with `1rem` gutters and `1rem` outer margins. All Bento cards stack vertically with `space-md` gaps.
- **Vertical Rhythm:** Separate major editorial sections with `space-xl` or larger, and maintain `space-lg` internal padding inside primary Bento cards.

## Elevation & Depth

Visual hierarchy relies on **tonal surface layering** paired with **extra-diffused ambient shadows**:

- **Tonal Layering:** Place `#FFFFFF` cards atop `#E8EBF2` or `#F5F6FA` backgrounds to establish immediate figure-ground separation without heavy borders.
- **Ambient Shadows:** Apply soft, low-opacity shadows tinted with deep blue (`rgba(9, 35, 99, 0.06)`) using a large blur radius (`24px`–`32px`) and subtle vertical offset (`8px`–`12px`). On hover, gently increase shadow diffusion and lift the card by `2px`.
- **Crisp Ghost Borders:** Reinforce card edges with a `1px` low-contrast outline (`rgba(20, 20, 20, 0.06)` on light surfaces; `rgba(255, 255, 255, 0.12)` inside `#092363` sections).

## Shapes

A **Rounded (`2`)** shape language softens the technical precision of the grid while keeping corners crisp and contemporary:

- **Base (`0.5rem`):** Applied to buttons, input fields, and small interactive controls.
- **Large (`1rem`):** Applied to standard Bento Grid cards, media containers, and dropdown panels.
- **Extra-Large (`1.5rem`):** Applied to featured hero cards, full-width showcase containers, and modal dialogs.
- **Pills (`9999px`):** Reserved for technical stack tags, status badges, and compact filter chips.

## Components

- **Buttons:**
  - *Primary:* Solid `#4054FF` fill with `#FFFFFF` `Inter` 600 text, `0.5rem` radius, and subtle deep-blue ambient shadow on hover.
  - *Secondary:* Transparent or `#FFFFFF` fill with a `1px` `#CBD5E1` border and `#141414` text.
  - *Ghost / Editorial Link:* Text-only with an animated arrow icon that shifts `4px` right on hover.
- **Chips & Technical Tags:** Pill-shaped (`9999px`) badges using `JetBrains Mono` (`label-sm`). Use `#F5F6FA` background with `#64748B` text on light surfaces, or `rgba(255, 255, 255, 0.1)` with `#FFFFFF` text on `#092363` sections.
- **Bento Grid Cards:** `#FFFFFF` surface, `1rem` or `1.5rem` corner radius, `space-lg` internal padding, and a `1px` ghost border. Include a top-left `JetBrains Mono` index or category label and a `Space Grotesk` title.
- **Lists & Project Index Rows:** Clean horizontal rows separated by `1px` `#E2E8F0` dividers. Pair a fixed-width `JetBrains Mono` project number on the left with a `Space Grotesk` title and right-aligned metadata.
- **Input Fields:** `#FFFFFF` background, `0.5rem` radius, `1px` `#CBD5E1` border, and `Inter` `body-md` text. Focus states transition the border to `#4054FF` with a soft `3px` `rgba(64, 84, 255, 0.15)` focus ring.
- **Checkboxes & Radio Buttons:** `0.25rem` radius for checkboxes and full circle for radios, using `#4054FF` fill when active and `#CBD5E1` borders when unchecked.