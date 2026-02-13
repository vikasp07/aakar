/**
 * Tailwind Configuration — Aakar Group
 * ─────────────────────────────────────
 * AESTHETIC MANDATE: "Luxury Magazine" Look
 *
 * STRICT RULES:
 *   ✗ NO pure White (#FFFFFF) — replaced by Warm Cream (#F5F2ED)
 *   ✗ NO pure Black (#000000) — replaced by Deep Charcoal (#1A1C1E)
 *
 * COLOR PHILOSOPHY:
 *   • cream    — warm paper-like base (#F5F2ED), reduces eye strain,
 *                evokes the tactile feel of an Architectural Digest page
 *   • charcoal — deep near-black (#1A1C1E) for sharp readability
 *                without the digital harshness of pure black
 *   • gold     — muted luxury (#C5A059) for CTAs and premium indicators,
 *                referencing Emaar/Damac's metallic accent language
 *   • clay     — earth terracotta for secondary warmth (Nature Distilled)
 *   • wood     — organic mid-tones for borders and subtle fills
 *   • sand     — neutral dividers that recede into the cream canvas
 *   • slate    — architectural steel for dark sections (footer, cards)
 *
 * TYPOGRAPHY:
 *   • Playfair Display — serif: heritage and editorial authority
 *   • Inter — geometric sans: technical precision and modernity
 *   Pairing logic: serif headlines create the "magazine cover" moment,
 *   sans body text keeps specs/details clean and scannable.
 */

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      /* ── "Luxury Magazine" Color Palette ───────────────── */
      colors: {
        /* Architectural Slate — dark sections, footer, navbar */
        slate: {
          50: "#f8f9fa",
          100: "#f0f1f3",
          200: "#e1e3e6",
          300: "#c8cbd0",
          400: "#8e939b",
          500: "#5f656e",
          600: "#454b54",
          700: "#333940",
          800: "#1e2328" /* Dark card backgrounds */,
          900: "#141719" /* Footer-level dark */,
          950: "#0a0c0e" /* Near-black, still NOT #000 */,
        },
        /* ── Muted Gold — Primary CTA accent ──────────────
         *  Referencing Damac Hills / Emaar's gold language.
         *  DEFAULT #C5A059 sits between brass and champagne —
         *  luxurious without being gaudy.                    */
        gold: {
          50: "#fdf9f0",
          100: "#f9f0d9",
          200: "#f2ddb0",
          300: "#e9c77d",
          400: "#d4aa5a",
          DEFAULT: "#C5A059" /* ★ Primary CTA gold */,
          500: "#C5A059",
          600: "#ad8a3f",
          700: "#8f6f30",
          800: "#755a28",
          900: "#614a23",
          950: "#372812",
        },
        /* ── Earth Clay — Secondary accent (warm terracotta) */
        clay: {
          50: "#fdf5ef",
          100: "#fbe8d5",
          200: "#f6ceaa",
          300: "#f0ad74",
          400: "#e8853c",
          500: "#d4743a",
          600: "#c67c4e" /* Secondary CTA, highlights */,
          700: "#a45a20",
          800: "#844921",
          900: "#6b3d1e",
          950: "#3a1d0e",
        },
        /* ── Warm Neutral — Wood ─────────────────────────── */
        wood: {
          50: "#faf6f1",
          100: "#f0e8db",
          200: "#e0cdb4",
          300: "#cdac88",
          400: "#bc8e64",
          500: "#8b6f47" /* Borders, secondary accents */,
          600: "#7a5c38",
          700: "#654a30",
          800: "#543e2c",
          900: "#483528",
          950: "#281b14",
        },
        /* ── Backgrounds — Warm Cream ────────────────────
         *  #F5F2ED replaces #FFFFFF everywhere.
         *  Creates the "expensive paper" feel of Lodha's
         *  The World Towers brochures.                     */
        cream: {
          DEFAULT: "#F5F2ED" /* ★ Page base — NO pure white */,
          50: "#FAF8F5",
          100: "#F5F2ED",
          200: "#EDE8E0",
          300: "#E2DAD0",
          400: "#D5CABB",
        },
        /* ── Sand — Dividers & subtle fills ──────────────── */
        sand: {
          DEFAULT: "#E2DAD0",
          light: "#EDE8E0",
          dark: "#D5CABB",
        },
        /* ── Deep Charcoal — Primary text ────────────────
         *  #1A1C1E replaces #000000 everywhere.
         *  High contrast on cream, zero digital harshness.  */
        charcoal: {
          DEFAULT: "#1A1C1E" /* ★ Primary text — NO pure black */,
          light: "#2E3135",
          lighter: "#5A5F66",
        },
      },

      /* ── Typography ────────────────────────────────────── */
      fontFamily: {
        /* Serif — editorial headlines. Playfair Display evokes
         * "heritage" and "established trust" — critical for
         * a real-estate brand targeting HNI buyers.           */
        serif: ['"Playfair Display"', "Georgia", "Cambria", "serif"],
        /* Sans — body text. Inter's geometric precision signals
         * "modern engineering" while remaining invisible (the
         * content speaks, not the font).                      */
        sans: ['"Inter"', "system-ui", "-apple-system", "sans-serif"],
      },
      fontSize: {
        /* Display scale follows a musical-ratio progression
         * for visual harmony across breakpoints                */
        "display-2xl": [
          "6rem",
          { lineHeight: "1.0", letterSpacing: "-0.04em" },
        ],
        "display-xl": [
          "5rem",
          { lineHeight: "1.05", letterSpacing: "-0.03em" },
        ],
        "display-lg": [
          "3.75rem",
          { lineHeight: "1.1", letterSpacing: "-0.025em" },
        ],
        "display-md": [
          "3rem",
          { lineHeight: "1.15", letterSpacing: "-0.02em" },
        ],
        "heading-xl": [
          "2.25rem",
          { lineHeight: "1.2", letterSpacing: "-0.015em" },
        ],
        "heading-lg": ["1.875rem", { lineHeight: "1.25" }],
        "heading-md": ["1.5rem", { lineHeight: "1.3" }],
        "heading-sm": ["1.25rem", { lineHeight: "1.35" }],
        "body-lg": ["1.125rem", { lineHeight: "1.75" }],
      },

      /* ── Spacing & Layout ──────────────────────────────── */
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      backdropBlur: {
        xs: "2px",
      },

      /* ── Animations ────────────────────────────────────── */
      keyframes: {
        "fade-up": {
          "0%": { opacity: 0, transform: "translateY(30px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        /* Slow float for decorative elements */
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        /* Pulse glow for CTAs on hover */
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(197, 160, 89, 0)" },
          "50%": { boxShadow: "0 0 20px 4px rgba(197, 160, 89, 0.3)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        "fade-in": "fade-in 0.5s ease-out forwards",
        shimmer: "shimmer 2s linear infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
      },

      /* ── Box Shadows — warm-tinted to match cream canvas ── */
      boxShadow: {
        /* Glassmorphism — uses warm undertone instead of cold blue */
        glass: "0 8px 32px 0 rgba(26, 28, 30, 0.08)",
        "glass-sm": "0 4px 16px 0 rgba(26, 28, 30, 0.06)",
        /* Luxury elevation — deep warm shadow for hero cards */
        luxury:
          "0 25px 60px -15px rgba(26, 28, 30, 0.2), 0 10px 20px -10px rgba(197, 160, 89, 0.05)",
        /* Standard card — subtle lift */
        card: "0 4px 20px -2px rgba(26, 28, 30, 0.06), 0 2px 6px -1px rgba(26, 28, 30, 0.04)",
        /* Inner glow for inputs on focus */
        "inner-glow": "inset 0 2px 4px 0 rgba(197, 160, 89, 0.1)",
      },

      /* ── Transitions ───────────────────────────────────── */
      transitionDuration: {
        400: "400ms",
        600: "600ms",
        800: "800ms",
      },
    },
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")],
};
