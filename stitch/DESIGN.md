---
name: Operations Precision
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
  on-surface-variant: '#45474c'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#75777d'
  outline-variant: '#c5c6cd'
  surface-tint: '#545f73'
  primary: '#091426'
  on-primary: '#ffffff'
  primary-container: '#1e293b'
  on-primary-container: '#8590a6'
  inverse-primary: '#bcc7de'
  secondary: '#515f74'
  on-secondary: '#ffffff'
  secondary-container: '#d5e3fd'
  on-secondary-container: '#57657b'
  tertiary: '#1e1200'
  on-tertiary: '#ffffff'
  tertiary-container: '#35260c'
  on-tertiary-container: '#a38c6a'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e3fb'
  primary-fixed-dim: '#bcc7de'
  on-primary-fixed: '#111c2d'
  on-primary-fixed-variant: '#3c475a'
  secondary-fixed: '#d5e3fd'
  secondary-fixed-dim: '#b9c7e0'
  on-secondary-fixed: '#0d1c2f'
  on-secondary-fixed-variant: '#3a485c'
  tertiary-fixed: '#fadfb8'
  tertiary-fixed-dim: '#ddc39d'
  on-tertiary-fixed: '#271902'
  on-tertiary-fixed-variant: '#564427'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  data-mono:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  container-padding: 16px
  gutter: 12px
  sidebar-width: 240px
  stack-compact: 4px
  stack-default: 8px
---

## Brand & Style

This design system is engineered for high-utility operational environments where information density and clarity are paramount. The brand personality is **deterministic, efficient, and reliable**, moving away from expressive marketing aesthetics toward a "tool-first" philosophy. 

The visual style is **Corporate Modern with a Focus on Information Density**. It prioritizes a calm, focused workspace by utilizing a systematic layout, subtle borders, and a restrained color palette. The goal is to reduce cognitive load for dispatchers who manage complex logistics over long durations. Every pixel is intentional, favoring utility and rapid scanning over decorative flourishes.

## Colors

The palette is anchored in a professional "Operations" spectrum. 
- **Primary & Secondary:** Deep Slate and Charcoal tones are reserved for persistent navigation elements and primary actions, providing a grounded structural frame.
- **Surface & Background:** A range of cool neutrals (Slate 50 to 200) defines the workspace, using subtle shifts in value rather than shadows to denote hierarchy.
- **Functional Colors:** High-chroma Green, Amber, and Red are used sparingly for status indicators (Completion, SLA warnings, and Urgent blockers). Their saturation is calibrated to pop against the neutral workspace without causing visual fatigue.

## Typography

The system utilizes **Inter** for its exceptional legibility at small sizes and neutral character. A tight typographic scale is employed to maintain high data density. 

- **Headlines:** Keep sizes modest (max 20px) to maximize screen real estate.
- **Body:** The 13px `body-sm` is the workhorse for table data and descriptions.
- **Labels:** Used for table headers and metadata, often in uppercase to differentiate from data.
- **Data Mono:** **JetBrains Mono** is introduced for IDs, serial numbers, and timestamps to ensure character distinction (e.g., distinguishing '0' from 'O') and vertical alignment in columns.

## Layout & Spacing

The layout follows a **Fixed Sidebar + Fluid Workspace** model. This ensures the primary dispatch board has maximum horizontal space to accommodate multi-column tables and Gantt-style views.

- **Grid:** A 4px baseline grid governs all spacing. 
- **Density:** Components use compact padding (8px internal) to allow more information to be visible above the fold. 
- **Responsiveness:** On tablet/desktop, the sidebar remains fixed. On mobile, the layout reflows into a single-column list view with the sidebar transforming into a bottom-sheet navigation.

## Elevation & Depth

This system avoids heavy shadows to maintain a "flat" tool-like appearance. Depth is conveyed through **Tonal Layering and Low-Contrast Outlines**:

- **Level 0 (Background):** The lowest layer, styled in Slate 50.
- **Level 1 (Card/Surface):** White surfaces with a 1px border in Slate 200. No shadow.
- **Level 2 (Modals/Popovers):** White surfaces with a 1px border and a very subtle, tight ambient shadow (4px blur, 5% opacity) to provide minimal separation.
- **Dividers:** 1px solid Slate 200 is used for both vertical and horizontal separators in tables and toolbars.

## Shapes

The shape language is precise and geometric. A **Soft (0.25rem / 4px)** corner radius is the standard for almost all elements, including buttons, input fields, and cards. This small radius maintains a professional, technical feel while being slightly more approachable than sharp 0px corners.

- **Status Badges:** Use a 2px radius or full-pill for distinct visual categorization.
- **Focus States:** Use a 2px offset ring to ensure the shape of the component is preserved during keyboard navigation.

## Components

- **Tables:** The core component. Use zebra-striping (Slate 50) on hover only. Cell padding is 8px vertical, 12px horizontal. Text should be vertically centered.
- **Status Badges:** Compact, using a tinted background (10% opacity of the functional color) with high-contrast text. Example: Success badge is Light Green BG with Dark Green text.
- **Buttons:** 
  - *Primary:* Solid Slate 800 with white text.
  - *Secondary:* White background with Slate 200 border and Slate 800 text.
  - *Tertiary/Ghost:* No border, used for utility actions in table rows.
- **Input Fields:** 32px height for density. 1px border (Slate 300) that darkens on focus. Use `body-sm` for input text.
- **Action Toolbar:** A persistent horizontal bar above data views containing search, filters, and view toggles, separated by subtle vertical dividers.
- **Vertical Navigation:** High-contrast sidebar (Slate 900) with active states indicated by a 2px left-accent border in a bright Blue/Info color.