---
name: Signal Operations
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#d3c5ac'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#9c8f79'
  outline-variant: '#4f4633'
  surface-tint: '#f9bd22'
  primary: '#ffe1a7'
  on-primary: '#402d00'
  primary-container: '#fbbf24'
  on-primary-container: '#6c4f00'
  inverse-primary: '#795900'
  secondary: '#c0c1ff'
  on-secondary: '#1000a9'
  secondary-container: '#3131c0'
  on-secondary-container: '#b0b2ff'
  tertiary: '#b6edff'
  on-tertiary: '#003641'
  tertiary-container: '#34daff'
  on-tertiary-container: '#005c6e'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdf9f'
  primary-fixed-dim: '#f9bd22'
  on-primary-fixed: '#261a00'
  on-primary-fixed-variant: '#5c4300'
  secondary-fixed: '#e1e0ff'
  secondary-fixed-dim: '#c0c1ff'
  on-secondary-fixed: '#07006c'
  on-secondary-fixed-variant: '#2f2ebe'
  tertiary-fixed: '#afecff'
  tertiary-fixed-dim: '#30d8fd'
  on-tertiary-fixed: '#001f27'
  on-tertiary-fixed-variant: '#004e5d'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  title-sm:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  body-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  code-md:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '400'
    lineHeight: 14px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 10px
    fontWeight: '700'
    lineHeight: 12px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  container-padding-sm: 12px
  container-padding-md: 16px
  gutter: 12px
  stack-gap: 8px
  table-row-height: 36px
---

## Brand & Style

This design system is engineered for high-stakes operational environments where data density and clarity are paramount. The aesthetic is **Technical Minimalism**, leaning into a professional "Canary" and "Operations" theme. It avoids decorative flourishes in favor of a deterministic, expert-oriented interface that feels like a mission control center.

The style utilizes a **Dark Mode First** approach, employing deep slate surfaces and high-contrast semantic indicators. The visual language is defined by sharp precision, utilizing subtle borders and tonal layering rather than heavy shadows to maintain a "flat but deep" architectural feel. It is designed to minimize cognitive load while maximizing the amount of actionable information visible on a single screen.

## Colors

The palette is optimized for long-duration monitoring in low-light environments. 
- **Core:** The primary "Canary" yellow (#FBBF24) is used sparingly for active states and critical highlights.
- **Surfaces:** A hierarchy of deep navy and slate provides the foundation. `background` is used for the canvas, `surface-dim` for primary containers (cards, sidebars), and `surface-bright` for interactive elements or hovered states.
- **Semantic Feedback:** Colors are chosen for high accessibility against dark backgrounds. Each semantic state is paired with a transparent container color to create subtle "glow" effects or background tints for status badges and rows.
- **Borders:** Use `border-subtle` for all structural divisions. Avoid pure black or high-contrast white borders.

## Typography

Typography is split into two functional roles:
1.  **Interface/UI (Geist):** Used for navigation, headings, and primary body text. It provides a clean, modern sans-serif feel that remains legible at small sizes.
2.  **Data/Technical (JetBrains Mono):** Used for Job IDs, timestamps, logs, and numerical data. The monospaced nature ensures column alignment in data tables and differentiates technical metadata from UI labels.

**Scale:** We prioritize "compact" over "large." Most UI labels will reside in the 12px-14px range. Use `label-caps` for table headers and section overviews to create a distinct visual hierarchy.

## Layout & Spacing

This design system uses a **Strict 4px Grid** to ensure high-density layouts.
- **Bento Logic:** Dashboard layouts should use a CSS Grid-based "Bento" approach where cards snap to a 12-column system.
- **Density:** Gutters are kept tight (12px) to allow for more data on screen. Padding within cards is typically 12px (`container-padding-sm`) for data-heavy views and 16px for summaries.
- **Tables:** Data tables are the heart of the system. Rows have a fixed height of 36px to maximize vertical visibility, using `code-md` typography for content.
- **Navigation:** A sticky left-hand rail (64px wide collapsed, 240px expanded) provides consistent access to modules.

## Elevation & Depth

In this operational environment, we avoid realistic shadows that can muddy the interface. Instead, we use **Tonal Layering** and **Stroke-based Depth**:
- **Level 0 (Base):** `background` (#020617). Used for the main app canvas.
- **Level 1 (Card):** `surface-dim` (#0F172A) with a 1px border of `border-subtle`. This is the default state for dashboard modules.
- **Level 2 (Interaction):** `surface-bright` (#1E293B). Used for hovered rows, active buttons, or floating popovers.
- **Glow Effects:** Critical status badges use a subtle `box-shadow` with a 4px blur, matching the semantic color at 30% opacity, to draw the eye without creating visual clutter.

## Shapes

To maintain a technical, engineering-focused appearance, we use a restricted radius system.
- **Standard Radius:** 4px (Soft) for buttons, input fields, and inner components.
- **Container Radius:** 8px (rounded-lg) for main dashboard cards and modals.
- **Pills:** Only used for status badges to differentiate them from interactive buttons.
- **Zero Radius:** Sharp corners are used for vertical dividers and edge-to-edge list items within cards.

## Components

- **Job Cards:** Compact containers featuring a `label-caps` category header, a `code-md` technical ID, and a right-aligned status badge.
- **Status Badges:** Compact pill-shaped elements using the semantic container background and a bold text color. Success uses Emerald, Warning uses Amber, Error uses Rose, and Retrying uses Indigo.
- **Data Tables:**
    - Header: Sticky, using `surface-dim` background, `border-subtle` bottom stroke, and `label-caps` text.
    - Rows: 36px height. Hover state uses `surface-bright`.
    - Columns: Fixed widths for technical IDs (Mono) and flexible widths for descriptions (Sans).
- **Buttons:**
    - Primary: Canary yellow background with #0F172A text. 
    - Secondary/Ghost: `border-subtle` outline, Geist Medium text.
- **Input Fields:** Dark background (#020617), 1px `border-subtle`, 4px radius. Focus state swaps border to Primary Canary.
- **Connectivity Indicator:** A small 8px circle in the header using a subtle pulse animation (Success color) to indicate real-time signal health.