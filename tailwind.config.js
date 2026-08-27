// Paleta, tipografia e tokens extraídos de:
// stitch-export/.../viela_gastron_mica/DESIGN.md
// "Refined Rustic Minimalism" — clima intimista de bistrô europeu, tons quentes.
module.exports = {
  content: ["./index.html", "./js/**/*.js"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "surface": "#fbf9f4",
        "surface-dim": "#dbdad5",
        "surface-bright": "#fbf9f4",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f5f3ee",
        "surface-container": "#f0eee9",
        "surface-container-high": "#eae8e3",
        "surface-container-highest": "#e4e2dd",
        "on-surface": "#1b1c19",
        "on-surface-variant": "#554240",
        "inverse-surface": "#30312e",
        "inverse-on-surface": "#f2f1ec",
        "outline": "#887270",
        "outline-variant": "#dbc0be",
        "surface-tint": "#9c413d",
        "primary": "#3e0003",
        "on-primary": "#ffffff",
        "primary-container": "#5d1212",
        "on-primary-container": "#e27770",
        "inverse-primary": "#ffb3ad",
        "secondary": "#974724",
        "on-secondary": "#ffffff",
        "secondary-container": "#ff996f",
        "on-secondary-container": "#772f0e",
        "tertiary": "#735c00",
        "on-tertiary": "#ffffff",
        "tertiary-container": "#cca72f",
        "on-tertiary-container": "#4e3d00",
        "error": "#ba1a1a",
        "on-error": "#ffffff",
        "error-container": "#ffdad6",
        "on-error-container": "#93000a",
        "primary-fixed": "#ffdad7",
        "primary-fixed-dim": "#ffb3ad",
        "on-primary-fixed": "#410004",
        "on-primary-fixed-variant": "#7e2a27",
        "secondary-fixed": "#ffdbce",
        "secondary-fixed-dim": "#ffb598",
        "on-secondary-fixed": "#370e00",
        "on-secondary-fixed-variant": "#79310f",
        "tertiary-fixed": "#ffe088",
        "tertiary-fixed-dim": "#e9c349",
        "on-tertiary-fixed": "#241a00",
        "on-tertiary-fixed-variant": "#574500",
        "background": "#fbf9f4",
        "on-background": "#1b1c19",
        "surface-variant": "#e4e2dd"
      },
      borderRadius: {
        sm: "0.125rem",
        DEFAULT: "0.25rem",
        md: "0.375rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px"
      },
      spacing: {
        "unit": "8px",
        "container-max": "1200px",
        "gutter": "32px",
        "margin-desktop": "64px",
        "margin-mobile": "20px",
        "section-gap": "120px"
      },
      fontFamily: {
        "display-lg": ["'Libre Caslon Text'", "Georgia", "serif"],
        "display-lg-mobile": ["'Libre Caslon Text'", "Georgia", "serif"],
        "headline-md": ["'Libre Caslon Text'", "Georgia", "serif"],
        "headline-sm": ["'Libre Caslon Text'", "Georgia", "serif"],
        "menu-price": ["'Libre Caslon Text'", "Georgia", "serif"],
        "body-lg": ["Manrope", "sans-serif"],
        "body-md": ["Manrope", "sans-serif"],
        "label-caps": ["Manrope", "sans-serif"]
      },
      fontSize: {
        "display-lg": ["64px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "400" }],
        "display-lg-mobile": ["40px", { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "400" }],
        "headline-md": ["32px", { lineHeight: "1.3", fontWeight: "400" }],
        "headline-sm": ["24px", { lineHeight: "1.4", fontWeight: "400" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "label-caps": ["12px", { lineHeight: "1.0", letterSpacing: "0.1em", fontWeight: "600" }],
        "menu-price": ["20px", { lineHeight: "1.0", fontWeight: "400" }]
      }
    }
  },
  plugins: []
};
