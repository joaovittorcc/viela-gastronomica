---
name: Viela Gastronômica
colors:
  surface: '#fbf9f4'
  surface-dim: '#dbdad5'
  surface-bright: '#fbf9f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ee'
  surface-container: '#f0eee9'
  surface-container-high: '#eae8e3'
  surface-container-highest: '#e4e2dd'
  on-surface: '#1b1c19'
  on-surface-variant: '#554240'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f1ec'
  outline: '#887270'
  outline-variant: '#dbc0be'
  surface-tint: '#9c413d'
  primary: '#3e0003'
  on-primary: '#ffffff'
  primary-container: '#5d1212'
  on-primary-container: '#e27770'
  inverse-primary: '#ffb3ad'
  secondary: '#974724'
  on-secondary: '#ffffff'
  secondary-container: '#ff996f'
  on-secondary-container: '#772f0e'
  tertiary: '#735c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#cca72f'
  on-tertiary-container: '#4e3d00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad7'
  primary-fixed-dim: '#ffb3ad'
  on-primary-fixed: '#410004'
  on-primary-fixed-variant: '#7e2a27'
  secondary-fixed: '#ffdbce'
  secondary-fixed-dim: '#ffb598'
  on-secondary-fixed: '#370e00'
  on-secondary-fixed-variant: '#79310f'
  tertiary-fixed: '#ffe088'
  tertiary-fixed-dim: '#e9c349'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#574500'
  background: '#fbf9f4'
  on-background: '#1b1c19'
  surface-variant: '#e4e2dd'
typography:
  display-lg:
    fontFamily: Libre Caslon Text
    fontSize: 64px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Libre Caslon Text
    fontSize: 40px
    fontWeight: '400'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Libre Caslon Text
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Libre Caslon Text
    fontSize: 24px
    fontWeight: '400'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.1em
  menu-price:
    fontFamily: Libre Caslon Text
    fontSize: 20px
    fontWeight: '400'
    lineHeight: '1.0'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 32px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style

The design system is built to evoke the intimate atmosphere of a high-end authorial kitchen nestled in a historic alleyway. The brand personality is **Sophisticated, Artisanal, and Warm**, bridging the gap between traditional Italian heritage and contemporary culinary techniques.

The aesthetic follows a **Refined Rustic Minimalism**. It prioritizes high-quality typography and a rich, earthy palette over complex UI patterns. The visual language uses generous whitespace to mimic the unhurried pace of a fine-dining experience. Subtle organic textures and precise metallic accents provide a tactile quality that feels grounded yet luxurious. The emotional goal is to make the guest feel invited into a private, curated space before they even step through the doors.

## Colors

The palette is inspired by the raw ingredients and architecture of the Mediterranean.

*   **Primary (Amarone Red):** A deep, full-bodied wine red used for key brand moments and primary interactions.
*   **Secondary (Terracotta):** A warm, sun-baked clay tone used for accents and to soften the high-contrast layout.
*   **Tertiary (Aged Gold):** Used sparingly for hairline borders, icons, and subtle metallic highlights to signify quality.
*   **Neutral (Crema):** An off-white, linen-inspired background color that provides warmth and avoids the clinical feel of pure white.
*   **Contrast (Charcoal):** A soft black used for typography and deep structural elements to provide weight and legibility.

## Typography

This design system utilizes a high-contrast typographic pair to balance tradition and modernity.

**Libre Caslon Text** is the primary serif, chosen for its authoritative yet graceful editorial feel. It should be used for all headlines, menu item names, and price points. Large display sizes should use tighter tracking to emphasize the elegance of the letterforms.

**Manrope** provides a clean, functional counterpoint. As a modern sans-serif, it ensures maximum legibility for descriptions, wine lists, and administrative labels. It should be set with generous line heights to maintain a breathable, upscale feel.

## Layout & Spacing

The layout philosophy is centered on **The Gallery Grid**, characterized by intentional imbalance and significant negative space. 

*   **Desktop:** Use a 12-column grid with wide 32px gutters. Content should rarely span the full 12 columns; instead, use offset placements (e.g., a 5-column text block paired with a 7-column image) to create a sophisticated, editorial rhythm.
*   **Mobile:** Transition to a single-column layout with 20px side margins. 
*   **Rhythm:** Spacing between major sections should be aggressive (120px+) to allow the eye to rest and to signify a premium experience that isn't rushed or crowded.

## Elevation & Depth

To maintain the "Rustic Modern" aesthetic, this design system avoids heavy shadows in favor of **Tonal Layering and Material Texture**.

1.  **Surfaces:** The base layer is the 'Crema' neutral. Elevated elements (like cards or modals) should use a slightly lighter tint or a very subtle linen texture overlay.
2.  **Borders:** Depth is primarily defined by 1px solid borders in 'Aged Gold' or low-opacity 'Charcoal'. This mimics the precision of architectural details.
3.  **Backdrop:** When modals are active, use a high-density 'Charcoal' backdrop blur (60% opacity) to create a focused, candle-lit focus on the foreground content.

## Shapes

The shape language is **Structured and Architectural**. 

Most containers and buttons use a very subtle "Soft" radius (0.25rem) to take the edge off the digital interface without losing the formality of a physical menu. Large imagery, particularly of the restaurant's interior or plated dishes, should remain "Sharp" (0px) to feel like framed photographs in a gallery. 

Interactive elements like chips or category filters can use the "Pill-shaped" configuration to provide a modern, friendly touchpoint amidst the more rigid serif typography.

## Components

*   **Buttons:** Primary buttons are solid 'Amarone Red' with 'Crema' text. Secondary buttons are 'Aged Gold' outlines with 'Charcoal' text. Use an elongated horizontal padding for a more elegant profile.
*   **Input Fields:** Minimalist design. A single 1px 'Charcoal' bottom border that transforms into 'Aged Gold' on focus. Labels use the 'label-caps' style positioned above the line.
*   **Cards:** Use for menu features or event highlights. Cards should have no shadow; instead, use a 1px 'Aged Gold' border and a subtle linen-textured background.
*   **Menu Items:** A specialized component. Title (Serif) on the left, price (Serif) on the right, and description (Sans-Serif) below. A dotted leader line in 'Aged Gold' may connect title and price for longer rows.
*   **Date/Time Pickers (Reservations):** Should feel like a premium calendar. High contrast, using 'Amarone Red' for the selected date and 'Crema' for the background.
*   **Accents:** Incorporate a "divider" component consisting of a thin gold line with a small diamond or floral flourish in the center to separate courses or sections.