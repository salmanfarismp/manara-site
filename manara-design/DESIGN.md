---
name: Corporate Enterprise Trust
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#444653'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#747684'
  outline-variant: '#c4c5d5'
  surface-tint: '#3757bd'
  primary: '#002271'
  on-primary: '#ffffff'
  primary-container: '#0a369d'
  on-primary-container: '#91a8ff'
  inverse-primary: '#b6c4ff'
  secondary: '#006d38'
  on-secondary: '#ffffff'
  secondary-container: '#74f9a0'
  on-secondary-container: '#00723a'
  tertiary: '#1e2b3e'
  on-tertiary: '#ffffff'
  tertiary-container: '#344156'
  on-tertiary-container: '#a0adc6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dce1ff'
  primary-fixed-dim: '#b6c4ff'
  on-primary-fixed: '#00154f'
  on-primary-fixed-variant: '#173da4'
  secondary-fixed: '#77fca3'
  secondary-fixed-dim: '#59df89'
  on-secondary-fixed: '#00210d'
  on-secondary-fixed-variant: '#005228'
  tertiary-fixed: '#d6e3fd'
  tertiary-fixed-dim: '#bac7e1'
  on-tertiary-fixed: '#0f1c2f'
  on-tertiary-fixed-variant: '#3b475c'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 3.5rem
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.03em
  display-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 2.25rem
    fontWeight: '800'
    lineHeight: '1.15'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 2.5rem
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.875rem
    fontWeight: '800'
    lineHeight: '1.25'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.75rem
    fontWeight: '700'
    lineHeight: '1.3'
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.25rem
    fontWeight: '700'
    lineHeight: '1.35'
    letterSpacing: -0.01em
  title-lg:
    fontFamily: Inter
    fontSize: 1.125rem
    fontWeight: '600'
    lineHeight: '1.4'
  title-md:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 0.9375rem
    fontWeight: '400'
    lineHeight: '1.55'
  body-sm:
    fontFamily: Inter
    fontSize: 0.8125rem
    fontWeight: '400'
    lineHeight: '1.5'
  label-lg:
    fontFamily: Inter
    fontSize: 0.875rem
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.02em
  label-md:
    fontFamily: Inter
    fontSize: 0.75rem
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 0.6875rem
    fontWeight: '600'
    lineHeight: '1'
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
  gutter-mobile: 1rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system embodies high-tier corporate authority, speed, and regulatory precision tailored for enterprise advisory, company formation, and governmental compliance services in the UAE. The aesthetic pairs the gravitas of institutional finance with modern digital execution. 

Key attributes:
- **Tone:** Authoritative, decisive, transparent, and approachable for international entrepreneurs and global conglomerates.
- **Design Philosophy:** Corporate Modern meets High-Legibility Technical Structure. It uses subtle geometric grid overlays, high-contrast typography, and purposeful badge highlights that signal verification, compliance, and guaranteed delivery (e.g., 48-hour turnarounds).
- **Emotional Intent:** To evoke unshakable confidence, clarity over complex legal processes, and the swift friction-free establishment of global ventures.

## Colors

The color palette directly references official corporate visual identity standards:
- **Primary (`#0A369D`):** The signature Deep Royal Blue, derived from the core logomark. Represents corporate legitimacy, legal compliance, and regional stability. Used for primary CTAs, active states, key titles, and brand containers.
- **Secondary (`#00A859`):** The Vibrant Emerald Green, rooted in the verification checkmark of the logo. Signals speed, successful attestation, live status badges, and affirmative callouts.
- **Tertiary (`#0E1B2E`):** A deep, ink-tinted Dark Slate Navy. Serves as high-contrast body text, footer grounding, and deep header sections.
- **Neutral Surface & Canvas (`#F8FAFC` & `#FFFFFF`):** Crisp, clean white layers paired with an ultra-light slate backing. Surfaces support a fine, technical background grid pattern (1px grid spaced at 32px intervals with 4% opacity).

## Typography

The typography structure uses two complementary typefaces:
- **Headlines (`Plus Jakarta Sans`):** Bold, geometric sans-serif featuring structured geometry and crisp diagonals. Used uppercase or mixed-case for impact headers, package callouts, and numerical pricing figures.
- **Body & Labels (`Inter`):** Highly legible, neutral workhorse engineered for maximum clarity across data sheets, certification checklists, and legal documentation.

Headlines larger than 32px automatically fall back to responsive mobile-specific tokens on smaller viewports. Uppercase tracking is reserved for badges, status indicators, and category taglines.

## Layout & Spacing

The layout operates on a standard 12-column responsive fluid grid designed to host structured package matrices, comparison breakdowns, and legal documentation steps.

- **Breakpoints:**
  - Mobile: `< 640px` (4 columns, `margin-mobile: 1rem`, `gutter-mobile: 1rem`)
  - Tablet: `640px – 1024px` (8 columns, `margin: 1.5rem`, `gutter: 1.25rem`)
  - Desktop: `> 1024px` (12 columns, max container width `1280px`, `margin: 2rem`, `gutter: 1.5rem`)

- **Rhythm:** Spacing follows an 8pt modular scale. Tight item relationships (such as attestation checkmarks or badge subtext) utilize `space-xs` and `space-sm`. Sectional card containers and structured forms leverage `space-lg` to `space-xl`.

## Elevation & Depth

Visual hierarchy is maintained through crisp tonal surfaces combined with low-contrast borders and restrained, tinted ambient shadows:
- **Flat Surface (Level 0):** Pure `#FFFFFF` resting on `#F8FAFC` base with a subtle 1px border (`#E2E8F0`).
- **Elevated Card (Level 1):** Resting card style for service offerings and packages. Employs `0 4px 16px -2px rgba(10, 54, 157, 0.06), 0 1px 3px rgba(14, 27, 46, 0.04)`.
- **Floating Popover / Modal (Level 2):** High-priority contact triggers and interactive price calculators. Employs `0 16px 36px -4px rgba(10, 54, 157, 0.12), 0 4px 12px rgba(14, 27, 46, 0.06)`.
- **High-Contrast Brand Card:** Deep Blue background (`#0A369D`) with inset or outer soft glow accents (`rgba(0, 168, 89, 0.25)`) to emphasize flagship packages (e.g., Dubai Mainland vs. Freezone banners).

## Shapes

The design system standardizes on a `Level 2 (Rounded)` shape foundation:
- Small components (buttons, input fields, badges, pill tags): `0.5rem` (8px).
- Structured containers (service cards, step-by-step attestation blocks, modals): `rounded-lg` at `1rem` (16px).
- Hero highlight clusters and promo packages: `rounded-xl` at `1.5rem` (24px).

This balance maintains technical rigor without appearing rigid, aligning directly with corporate collateral and modern digital onboarding interfaces.

## Components

### Buttons
- **Primary:** Background `#0A369D`, white text, `font-weight: 600`, radius `8px`. Subtle top edge highlight, hover state transition to `#072B61`.
- **Accent / Conversion (WhatsApp / Direct Action):** Background `#00A859`, white text, paired with checkmark or communication icon. Hover state transition to `#008e4b`.
- **Secondary / Outlined:** Transparent background, 1.5px border `#0A369D`, text `#0A369D`. Hover fill with 6% opacity tint.

### Badges & Trust Signals
- **Service Assurance Badges:** Pill or 8px rounded badges featuring a 1.5px colored border and soft pastel fill (e.g., `#00A859` text over `#E8F8F0` background).
- **Fast-Track Turnaround Badges:** Dark Slate or Royal Blue pill containers with clock or checkmark icon and stark white typography (e.g., "Trade License Within 48 Hours").

### Checklists & Verification Items
- Each item is preceded by a solid circular or rounded square badge housing the secondary green checkmark (`#00A859`), separated by `space-sm` from title and descriptive text.
- Border accents: Optional left border rule in `#00A859` or `#0A369D` for stacked service features.

### Cards & Fee Structure Panels
- Standard white surface, `1px solid #E2E8F0`, `16px` border-radius, `space-lg` internal padding.
- **Pricing Highlight Component:** Features a high-contrast dual-tone layout (e.g., Deep Blue header holding the package moniker, paired with an emerald green pill or banner presenting the transparent fee in bold `Plus Jakarta Sans`, such as "AED 3,500").

### Input Fields
- Height `48px`, background `#FFFFFF`, border `1.5px solid #CBD5E1`, rounded `8px`, typography `Inter body-md`.
- Focused state: Border transitions to `#0A369D` with a subtle focus ring (`0 0 0 3px rgba(10, 54, 157, 0.15)`).