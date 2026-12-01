---
name: TrackFlow Talent
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#424752'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#727784'
  outline-variant: '#c2c6d5'
  surface-tint: '#0f5bbd'
  primary: '#004290'
  on-primary: '#ffffff'
  primary-container: '#0959bb'
  on-primary-container: '#c4d5ff'
  inverse-primary: '#adc6ff'
  secondary: '#505f79'
  on-secondary: '#ffffff'
  secondary-container: '#d2e0ff'
  on-secondary-container: '#55637e'
  tertiary: '#004c57'
  on-tertiary: '#ffffff'
  tertiary-container: '#006673'
  on-tertiary-container: '#5ae7ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a41'
  on-primary-fixed-variant: '#004494'
  secondary-fixed: '#d6e3ff'
  secondary-fixed-dim: '#b8c7e6'
  on-secondary-fixed: '#0c1c33'
  on-secondary-fixed-variant: '#394760'
  tertiary-fixed: '#9fefff'
  tertiary-fixed-dim: '#3cd9f1'
  on-tertiary-fixed: '#001f24'
  on-tertiary-fixed-variant: '#004e59'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.03em
  data-tabular:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: -0.005em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-dense: 0.5rem
  margin: 1.5rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 0.75rem
  space-lg: 1.25rem
  space-xl: 2rem
---

## Brand & Style

This design system governs an enterprise internal Applicant Tracking System (ATS) tailored for high-volume logistics, warehouse management, and e-commerce talent acquisition. The visual language balances corporate authority with operational precision, engineered for recruiter productivity, candidate pipeline tracking, and cross-shift team coordination.

The design movement combines **Modern High-Density SaaS** with **Subtle Technical Minimalist** aesthetics. It rejects superfluous ornamentation in favor of structured data visibility, clear visual hierarchy, and instant scannability. Information architecture prioritizes rapid triage, keyboard-first navigation, and unambiguous candidate progression through fulfillment and logistics roles.

The target audience comprises People & Talent specialists, logistics plant recruiters, regional operations heads, and HR directors. The interface evokes trust, operational rigor, disciplined velocity, and executive readiness.

## Colors

The palette establishes an operational hierarchy rooted in maritime corporate depth and active digital indicators, fully adhering to WCAG AA contrast standards.

### Light Mode Foundations
- **Canvas Base:** `#F5F4F0` — Warm tinted industrial background that mitigates glare during intensive shift recruitment.
- **Surface Elevation:** `#FFFFFF` — Crisp contrast for data tables, kanban cards, and candidate profile panels.
- **Surface Accent / Subtle:** `#EDECE7` — Neutral dividers, alternating table row stripes, and secondary card containers.
- **Primary Brand / Action:** `#0959BB` — Interactive states, primary pipeline actions, active navigation anchors.
- **Deep Navy / High Contrast:** `#06162D` — Structural headers, top navigation bars, key executive metrics, and primary text headings.
- **Teal / Accent Indicator:** `#06C4DC` — Highlighting active warehouse fulfillment metrics, real-time sourcing feeds, and data visualizations.
- **Text Primary:** `#0F172A`
- **Text Secondary:** `#475569`
- **Border Default:** `#E2E8F0`

### Dark Mode Foundations
- **Canvas Base:** `#0B1120` — Low-luminance cockpit background for nighttime terminal management and low-glare office environments.
- **Surface Elevation:** `#152238` — Card surfaces, modal drawers, and data-grid cells.
- **Surface Raised / Active:** `#1E2F4D` — Selected rows, hover tiers, and dropdown menus.
- **Primary Brand / Action:** `#2F7DE1` — Adjusted for calibrated luminance against deep surfaces.
- **Accent Indicator:** `#06C4DC` — Unchanged, acting as high-contrast telemetry indicators.
- **Text Primary:** `#F1F5F9`
- **Text Secondary:** `#94A3B8`
- **Border Default:** `#223554`

### Semantic Pipeline Badges (Pastel Fill + Structured Border)
- **Sourced / Applied:** Fill `#EFF6FF` / Border `#BFDBFE` / Text `#1D4ED8` (Dark: Fill `#172554` / Border `#1E40AF` / Text `#93C5FD`)
- **Screening / In Review:** Fill `#FEF3C7` / Border `#FDE68A` / Text `#B45309` (Dark: Fill `#451A03` / Border `#78350F` / Text `#FCD34D`)
- **Operational Interview / Trial:** Fill `#F3E8FF` / Border `#E9D5FF` / Text `#6B21A8` (Dark: Fill `#3B0764` / Border `#581C87` / Text `#D8B4FE`)
- **Offer Extended / Ready to Hire:** Fill `#ECFDF5` / Border `#A7F3D0` / Text `#047857` (Dark: Fill `#064E3B` / Border `#065F46` / Text `#6EE7B7`)
- **Disqualified / Archived:** Fill `#F1F5F9` / Border `#CBD5E1` / Text `#475569` (Dark: Fill `#1E293B` / Border `#334155` / Text `#94A3B8`)
- **Urgent Need / Alert:** Fill `#FEF2F2` / Border `#FECACA` / Text `#B91C1C` (Dark: Fill `#450A0A` / Border `#7F1D1D` / Text `#FCA5A5`)

## Typography

The typography is built entirely on **Inter** to ensure optical neutrality, tabular alignment, and unambiguous legibility at small sizes.

- **Tabular Figures:** All numeric displays (requisition IDs, application counts, time-to-hire days, wage rates) must enforce `font-feature-settings: "tnum" 1` to prevent jitter during updates and ensure vertical alignment in table columns.
- **Data Density:** `body-md` (14px) serves as the primary interface workhorse for table records, input fields, and pipeline descriptions. `body-sm` (12px) handles secondary metadata (warehouse site, branch code, shift assignment).
- **Status & Metadata:** All compact pipeline badges and category tags utilize `label-sm` with slight positive tracking (`+0.03em`) and uppercase or title-case text transform for quick optical differentiation.

## Layout & Spacing

TrackFlow Talent uses a high-density, viewport-responsive layout designed for 1080p and 1440p enterprise displays, with complete resilience down to tablet and mobile screens used by warehouse managers on floor visits.

### Grid & Structure
- **Desktop (>= 1280px):** Fixed collapsible left sidebar (240px wide, collapsing to 64px icon rail), paired with a fluid main operational viewport with `1.5rem` canvas margins and a 12-column grid utilizing `1rem` standard gutters.
- **Split Pipeline View:** Dual-pane layout dividing the viewport into candidate list/kanban (60% width) and deep candidate dossier inspection drawer (40% width).
- **Tablet / Small Viewports (768px - 1279px):** Sidebar collapses to an off-canvas drawer; kanban transitions from multi-column horizontal scroll to tabbed-stage column focus.
- **Mobile (< 768px):** Single-column stacked cards, full-width bottom action sheets for stage transitions, outer margin reduced to `1rem`.

### Density Scale
- **Compact Data Rows:** Table row heights locked to 40px in standard density and 32px in high-density shift views.
- **Component Padding:** `space-xs` (4px) and `space-sm` (8px) govern input internals and badge padding. `space-md` (12px) defines card inner padding and toolbar component grouping.

## Elevation & Depth

Visual separation relies on calibrated borders, structured surface fills, and subdued ambient shadows to avoid visual fatigue across multi-hour recruiter shifts.

### Elevation Levels
- **Level 0 (Flat Canvas):** No shadow. `#F5F4F0` (Light) / `#0B1120` (Dark).
- **Level 1 (Data Surfaces & Cards):** 
  - Light: `0 1px 2px 0 rgba(6, 22, 45, 0.05)`, border `1px solid #E2E8F0`.
  - Dark: `0 1px 2px 0 rgba(0, 0, 0, 0.35)`, border `1px solid #223554`.
- **Level 2 (Active Drag / Hover / Popover):**
  - Light: `0 4px 6px -1px rgba(6, 22, 45, 0.08), 0 2px 4px -2px rgba(6, 22, 45, 0.04)`, border `1px solid #CBD5E1`.
  - Dark: `0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -2px rgba(0, 0, 0, 0.3)`, border `1px solid #2F4568`.
- **Level 3 (Candidate Dossier Drawers & Dialog Modals):**
  - Light: `0 20px 25px -5px rgba(6, 22, 45, 0.1), 0 8px 10px -6px rgba(6, 22, 45, 0.04)`.
  - Dark: `0 20px 25px -5px rgba(0, 0, 0, 0.7), 0 8px 10px -6px rgba(0, 0, 0, 0.5)`.

No aggressive multi-colored neon glows are permitted, except for a restrained 2px focus ring (`#06C4DC` at 40% opacity) for keyboard accessibility.

## Shapes

The system implements a controlled `roundedness: 2` scale, standardizing UI elements with `0.5rem` (8px) borders, medium containers with `1rem` (16px), and maximum containers with `1.5rem` (24px).

- **Buttons, Form Inputs, Badges, & Chips:** `8px` (`rounded-md` to `rounded-lg`). Creates a modern, clean edge that avoids the juvenile softness of full pills while steering clear of brutalist sharp angles.
- **Kanban Column Cards & Table Wrappers:** `8px` outer containment.
- **Modal Windows & Slide-over Inspection Drawers:** `16px` on exposed corners.
- **Pill Shape Exception:** Solely reserved for count indicators inside tabs (e.g., `(42 candidates)` badge) to contrast against squared stage containers.

## Components

### Buttons
- **Primary:** Filled `#0959BB`, text `#FFFFFF`, border-none. Subtle hover shift to `#084E96`. Active scale `0.98`. Focus ring: 2px offset with `#06C4DC`.
- **Secondary / Corporate:** Background transparent, border `1px solid #CBD5E1` (Dark: `#223554`), text `#06162D` (Dark: `#F1F5F9`). Hover: surface `#EDECE7` (Dark: `#1E2F4D`).
- **Destructive:** Border `1px solid #FECACA`, background `#FEF2F2`, text `#B91C1C`. (Dark: background `#450A0A`, border `#7F1D1D`, text `#FCA5A5`).
- **Dimensions:** Compact 32px height for bulk table actions; standard 38px for form submission.

### Status Badges & Chips
- **Design Structure:** Height 22px, padding `2px 8px`, font size `11px`, font weight `600`, border radius `6px`.
- Composed strictly of the pastel semantic tokens with matching 1px crisp outline.
- Must include optional 6px circular dot indicator preceding label text for colorblind-assistive scanning.

### Input Fields & Search Bars
- **Style:** Height 36px, typography `body-md`. Light mode background `#FFFFFF`, border `1px solid #CBD5E1`. Dark mode background `#152238`, border `1px solid #223554`.
- **Global Candidate Search:** Expanded search bar with leading magnifying lens icon, shortcut indicator `⌘K`, and clear icon. Focus state draws 1px solid `#0959BB` with 3px shadow halo `#06C4DC` at 20% opacity.

### Checkboxes & Radio Buttons
- Precision 16x16px boxes. Border radius `4px` (checkboxes) and `50%` (radios).
- Unchecked: `1.5px solid #94A3B8`.
- Checked: Background `#0959BB`, border `#0959BB`, checkmark icon in `#FFFFFF`.

### Candidate Pipeline Cards (Kanban)
- Base surface with 1px border. Drag handle on top right.
- **Content Hierarchy:** Candidate name (`headline-sm`), Requisition title / Hub location (`body-sm`), qualification match rating indicator (e.g. `94% Match` in subtle teal), time in current stage tag, and assigned recruiter avatar.
- Multi-select checkbox positioned top-left for bulk stage advancement.

### Data Tables (Candidate Pipeline & Shifts)
- Compact header row with sticky positioning, uppercase tracking `0.05em`, text `#64748B`.
- Row hover reveals quick inline action buttons: *Schedule Shift Trial*, *Send Message*, *Move Stage*, *Reject*.
- Alternating zebra backgrounds optional for large 50+ item batch logs.