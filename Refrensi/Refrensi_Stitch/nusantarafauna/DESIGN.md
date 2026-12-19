---
name: NusantaraFauna
colors:
  surface: '#f1fcf6'
  surface-dim: '#d2dcd7'
  surface-bright: '#f1fcf6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#ecf6f1'
  surface-container: '#e6f0eb'
  surface-container-high: '#e0ebe5'
  surface-container-highest: '#dae5e0'
  on-surface: '#141d1a'
  on-surface-variant: '#424845'
  inverse-surface: '#29322f'
  inverse-on-surface: '#e9f3ee'
  outline: '#727875'
  outline-variant: '#c2c8c4'
  surface-tint: '#4e635b'
  primary: '#000f0a'
  on-primary: '#ffffff'
  primary-container: '#122620'
  on-primary-container: '#798e86'
  inverse-primary: '#b5ccc2'
  secondary: '#9d4405'
  on-secondary: '#ffffff'
  secondary-container: '#fe8d4e'
  on-secondary-container: '#6d2c00'
  tertiary: '#190706'
  on-tertiary: '#ffffff'
  tertiary-container: '#331c1b'
  on-tertiary-container: '#a4817f'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d1e8de'
  primary-fixed-dim: '#b5ccc2'
  on-primary-fixed: '#0b1f19'
  on-primary-fixed-variant: '#374b44'
  secondary-fixed: '#ffdbcb'
  secondary-fixed-dim: '#ffb691'
  on-secondary-fixed: '#341100'
  on-secondary-fixed-variant: '#783100'
  tertiary-fixed: '#ffdad8'
  tertiary-fixed-dim: '#e5bdbb'
  on-tertiary-fixed: '#2b1515'
  on-tertiary-fixed-variant: '#5c403e'
  background: '#f1fcf6'
  on-background: '#141d1a'
  surface-variant: '#dae5e0'
  warm-ivory: '#F8F9F6'
  pure-white: '#FFFFFF'
  charcoal-black: '#1A1D1C'
  soft-stone: '#E5E7EB'
  crimson-alert: '#B91C1C'
  soft-amber: '#FEF3C7'
  amber-text: '#B45309'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 42px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 28px
  title-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '700'
    lineHeight: 24px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-sm-italic:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system embodies **Editorial Minimalism** paired with **Nature-Tech**, tailored for an Indonesian endemic wildlife encyclopedia and conservation platform. It is designed to feel educational, authoritative, warm, and deeply respectful of tropical biodiversity.

The target audience includes conservationists, students, researchers, eco-tourists, and nature enthusiasts. The interface evokes a sense of calm wonder and urgency for preservation—balancing generous whitespace and crisp editorial typography with rich, atmospheric wildlife photography.

A clear visual hierarchy separates dark, immersive hero moments from bright, scannable catalog surfaces, ensuring complex scientific and conservation data remains approachable and engaging.

## Colors

The palette is anchored in a light color mode (`#F8F9F6` Warm Off-White / Ivory) that mimics archival paper, allowing wildlife photography and status indicators to stand out naturally.

- **Primary (`#122620` Deep Forest Green):** Used for the hero banner backdrop, active region filter pills, and high-emphasis dark surfaces.
- **Secondary (`#C86428` Warm Terracotta):** Reserved for primary Call-to-Action buttons (e.g., "Mulai Eksplorasi") and brand accents to draw immediate user focus.
- **Neutral (`#5C6662` Muted Sage Grey):** Applied to secondary text, scientific names, and subtle UI metadata.
- **Surfaces & Text:** Pure White (`#FFFFFF`) is used for animal cards, search inputs, and inactive filter tabs. Charcoal Black (`#1A1D1C`) provides high-contrast legibility for headings and local species names, while Soft Stone (`#E5E7EB`) defines subtle `1px` borders.
- **Semantic Status:** IUCN conservation statuses use **Crimson Alert** (`#B91C1C` background with `#FFFFFF` text) for *Kritis* (Critically Endangered) and **Soft Amber** (`#FEF3C7` background with `#B45309` text) for *Terancam* (Endangered).

## Typography

The typographic system pairs **Playfair Display** for editorial gravitas with **Plus Jakarta Sans** for clean, modern legibility.

- **Headlines:** `Playfair Display` is used for the hero title (`display-lg`) and brand wordmark accents, evoking the feel of a curated natural history publication.
- **UI & Catalog Content:** `Plus Jakarta Sans` handles section headings (`headline-md`), local species names (`title-lg`), body copy (`body-lg`, `body-md`), and interactive labels (`label-md`, `label-sm`).
- **Scientific Nomenclature:** Binomial scientific names (e.g., *Pongo pygmaeus*) use `body-sm-italic` in Muted Sage Grey (`#5C6662`) directly beneath the bold local species name.

## Layout & Spacing

The layout uses a **centered fixed-width container** (`max-width: 1280px`) with a **4-column CSS grid** for the primary wildlife catalog on desktop (`24px` / `1.5rem` gap).

- **Desktop (≥1024px):** 4-column catalog grid, `80px` top navigation bar, and `64px` internal padding on the hero banner.
- **Tablet (768px–1023px):** Reflows to a 2-column catalog grid with `1.5rem` outer margins.
- **Mobile (<768px):** Stacks into a single-column catalog grid, collapses navigation into a compact header, and reduces hero padding to `1.5rem`.
- **Rhythm:** Section transitions use generous vertical spacing (`space-xl` / `40px` above filter bars, `space-lg` / `24px` below) to maintain an airy, editorial pace.

## Elevation & Depth

Visual hierarchy relies on **low-contrast outlines** paired with **subtle ambient shadows** rather than heavy drop shadows.

- **Resting Surfaces:** Animal cards sit on Pure White (`#FFFFFF`) against the Warm Off-White (`#F8F9F6`) canvas, framed by a `1px solid #EAECE6` border and a whisper-soft ambient shadow (`0 2px 8px rgba(0, 0, 0, 0.03)`).
- **Interactive Hover:** Hovering over an animal card elevates it slightly (`translateY(-4px)`) with a slightly deeper ambient shadow, while the inner `4:5` portrait image scales smoothly (`scale(1.03)`).
- **Hero Overlay:** The hero banner uses a directional gradient overlay from `#122620` (95% opacity) on the left to transparent on the right, creating depth behind white typography over atmospheric photography.

## Shapes

The shape language is **Rounded**, balancing organic softness with structured editorial precision:

- **Hero Banner:** `20px` (`1.25rem`) border radius for an inviting, framed viewport.
- **Animal Cards:** `16px` (`1rem`) outer container radius, nesting `12px` (`0.75rem`) inner image corners.
- **Buttons & Inputs:** `8px` (`0.5rem`) border radius for primary CTAs, search bars, and dropdown triggers.
- **Pills & Badges:** Full pill radius (`9999px`) for region filter tabs and conservation status badges.

## Components

- **Buttons:** Primary CTA buttons use Warm Terracotta (`#C86428`) with Pure White (`#FFFFFF`) text, `12px 24px` padding, and `8px` border radius. Secondary/filter dropdown buttons use `#FFFFFF` with a `1px solid #E5E7EB` border.
- **Chips & Filter Pills:** Region tabs (e.g., *Sumatra*, *Jawa*, *Kalimantan*, *Sulawesi*, *Papua*) use pill shapes (`9999px`) with `10px` gaps. Active tabs use Deep Forest Green (`#122620`) with white text; inactive tabs use `#FFFFFF` with `#E5E7EB` borders and `#1A1D1C` text.
- **Conservation Status Badges:** Compact pills (`4px 12px` padding, `12px`–`13px` Medium text) positioned at the bottom of each card. *Kritis* uses `#B91C1C` / `#FFFFFF`; *Terancam* uses `#FEF3C7` / `#B45309`.
- **Input Fields:** The header search bar uses an `#EAECE6` background, `8px` border radius, a left-aligned magnifying glass icon, and `"Search"` placeholder text.
- **Animal Cards:** `12px` internal padding, `4:5` portrait image (`object-fit: cover`), followed by `14px` top padding for the bold local name (`18px`), italic scientific name (`13px`), and `12px` spacing above the status badge.
- **Navigation Bar:** `80px` height, `1280px` max-width, featuring the two-tone **Nusantara** (`#1A1D1C`) + **Fauna** (`#C86428`) wordmark on the left, `32px`-spaced links in the center, and the search input on the right.