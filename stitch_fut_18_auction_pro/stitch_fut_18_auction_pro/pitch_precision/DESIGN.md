---
name: Pitch Precision
colors:
  surface: '#0c160a'
  surface-dim: '#0c160a'
  surface-bright: '#313c2e'
  surface-container-lowest: '#071106'
  surface-container-low: '#141e12'
  surface-container: '#182216'
  surface-container-high: '#222d20'
  surface-container-highest: '#2d382a'
  on-surface: '#dae6d3'
  on-surface-variant: '#b9ccb2'
  inverse-surface: '#dae6d3'
  inverse-on-surface: '#283326'
  outline: '#84967e'
  outline-variant: '#3b4b38'
  surface-tint: '#00e63c'
  primary: '#ebffe3'
  on-primary: '#003908'
  primary-container: '#00ff44'
  on-primary-container: '#007118'
  inverse-primary: '#006e17'
  secondary: '#ffecc0'
  on-secondary: '#3d2f00'
  secondary-container: '#fecb00'
  on-secondary-container: '#6e5700'
  tertiary: '#fff8f4'
  on-tertiary: '#442b0f'
  tertiary-container: '#ffd5ac'
  on-tertiary-container: '#795b3a'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#72ff72'
  primary-fixed-dim: '#00e63c'
  on-primary-fixed: '#002203'
  on-primary-fixed-variant: '#00530f'
  secondary-fixed: '#ffe08b'
  secondary-fixed-dim: '#f1c100'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#584400'
  tertiary-fixed: '#ffdcbc'
  tertiary-fixed-dim: '#e8bf97'
  on-tertiary-fixed: '#2c1700'
  on-tertiary-fixed-variant: '#5d4123'
  background: '#0c160a'
  on-background: '#dae6d3'
  surface-variant: '#2d382a'
typography:
  display-lg:
    fontFamily: Oswald
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: -0.02em
  headline-xl:
    fontFamily: Oswald
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 52px
  headline-lg:
    fontFamily: Oswald
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 36px
  headline-lg-mobile:
    fontFamily: Oswald
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 28px
  stat-value:
    fontFamily: Oswald
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 32px
  body-lg:
    fontFamily: Source Sans 3
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Oswald
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 16px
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
  gutter: 16px
  margin-mobile: 16px
  margin-desktop: 32px
  panel-gap: 2px
---

## Brand & Style

The visual identity of the design system captures the raw, electric energy of late-2010s football broadcast and gaming interfaces. It is a high-performance aesthetic designed for data-rich environments where speed and impact are paramount. The style is **Aggressive High-Contrast**, eschewing modern softness for a gritty, technical feel.

The UI should evoke the atmosphere of a stadium under floodlights: dark, focused, and high-stakes. It utilizes a "broadcast-first" philosophy, where every element feels like a live overlay on a match day. Key visual drivers include:
- **Kinetic Energy:** Use of slanted lines, clipped corners, and italicized accents.
- **Data Dominance:** Prominent numbers and condensed typography to fit maximum information without losing legibility.
- **Industrial Precision:** Thin, sharp borders and subtle metallic gradients instead of soft shadows.

## Colors

The palette is anchored in a deep, textured navy that provides a high-contrast foundation for the "Vivid Pitch Green" primary accent. 

- **Primary (#00ff44):** Used for critical actions, active states, and success indicators. It mimics the neon brilliance of digital scoreboards.
- **Secondary (#ffcc00):** Reserved for "Elite" status items, high-value statistics, and premium UI tiers (e.g., Rare items, Gold cards).
- **Backgrounds:** The base layer is a near-black navy. Interactive panels use a slightly lighter blue-gray to create depth without relying on elevation shadows.
- **Accents:** Use thin white or light-gray lines for separators to maintain a "blueprint" or technical drawing feel.

## Typography

Typography in the design system is built for impact. **Oswald** provides the condensed, punchy feel of a broadcast scoreboard, used exclusively for headlines, stats, and navigation. **Source Sans 3** provides the necessary utility and legibility for long-form data, descriptions, and settings.

- **Headlines:** Always uppercase. Use tight letter-spacing for the display sizes to create a "blocky" aesthetic.
- **Statistics:** Numbers are the heroes of this UI. Stat values should use the `stat-value` token to stand out against label text.
- **Hierarchy:** Dramatic scale shifts between large display numbers and small, utilitarian labels are encouraged to replicate the "FIFA Ultimate Team" card feel.

## Layout & Spacing

This design system utilizes a **Rigid Grid** model. Layouts should feel constructed and architectural.

- **Grid:** A 12-column system for desktop, collapsing to 4 columns for mobile. 
- **The "Bento" Approach:** Content should be housed in distinct rectangular panels. Use a very tight `panel-gap` (2px) between grouped items to create a monolithic, "tiled" appearance.
- **Margins:** Large outer margins on desktop (32px+) help center the "arena" of the content, focusing the user's eye on the central dashboard or card viewer.
- **Density:** High information density is preferred. Use 8px and 16px increments for internal padding within panels to keep the look compact and professional.

## Elevation & Depth

Depth is achieved through **Tonal Stacking** and **Sharp Outlines** rather than soft shadows.

- **Layering:** Level 0 is the base background (#0a0e17). Level 1 is the panel color (#1a222d).
- **Outlines:** All panels and interactive elements must have a 1px solid border. Use #2a3544 for standard containers and the Primary Green or Gold for "selected" or "active" states.
- **Lighting:** Use subtle linear gradients (top-to-bottom) on panels to simulate stadium lighting. For example: `linear-gradient(180deg, #222d3a 0%, #1a222d 100%)`.
- **Textured Background:** A faint noise or "turf" texture overlay at 2-3% opacity should be applied to the base background to remove the "flat" digital feel.

## Shapes

The shape language is dominated by **Angular Geometry**. 

- **Clipped Corners:** Where possible, use CSS `clip-path` to create 45-degree angled corners (chamfers) on the top-right or bottom-left of panels and buttons. This is a signature of late-2010s sports games.
- **Radius:** Standard corners are sharp (0px) or slightly softened to 2px (Soft). Avoid any large radii; the interface should feel "hard" and industrial.
- **Separators:** Use thin, vertical or horizontal lines with 0.5px to 1px width to divide content within a single panel.

## Components

- **Buttons:** Rectangular with clipped corners. Primary buttons use the Green background with black text. Secondary buttons are ghost-style with white borders. All buttons use `Oswald` Bold Uppercase.
- **Cards:** The core of the UI. Cards should have a subtle top-light gradient and a 1px border. Use the secondary gold color for "Rare" item tiers.
- **Input Fields:** Darker than the panel surface, with a 1px bottom-border that glows Green when focused. No rounded corners.
- **Status Chips:** Small, rectangular labels. Use "Pitch Green" for positive stats and "Danger Red" (#ff4444) for negative.
- **Progress Bars:** Flat, non-rounded bars. Use a "segmented" look (repeating transparent lines) to mimic old-school LED displays.
- **Lists:** High-density rows with `panel-gap` spacing. Each row should have a hover state that slightly brightens the background and adds a green left-edge "accent" bar.