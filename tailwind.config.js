module.exports = {
  content: [
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "app/**/*.{ts,tsx}",
    "components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        colorgraywhite: "var(--colorgraywhite)",
        "dsc-2": "var(--dsc-2)",
        "swatchlight-600": "var(--swatchlight-600)",
        "swatchprimary-900": "var(--swatchprimary-900)",
        "x-backgroundlighttheme-bglevel-1":
          "var(--x-backgroundlighttheme-bglevel-1)",
        "x-backgroundlighttheme-bglevel0":
          "var(--x-backgroundlighttheme-bglevel0)",
        "x-backgroundlighttheme-bglevel1":
          "var(--x-backgroundlighttheme-bglevel1)",
        "x-borderlighttheme-border": "var(--x-borderlighttheme-border)",
        "x-textdarktheme-default": "var(--x-textdarktheme-default)",
        "x-textlighttheme-default": "var(--x-textlighttheme-default)",
        "x-textlighttheme-muted": "var(--x-textlighttheme-muted)",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        "body-body-small": "var(--body-body-small-font-family)",
        "label-label": "var(--label-label-font-family)",
        "label-label-small": "var(--label-label-small-font-family)",
        "web-body-text-paragraph-bold":
          "var(--web-body-text-paragraph-bold-font-family)",
        "web-body-text-paragraph-regular":
          "var(--web-body-text-paragraph-regular-font-family)",
        "web-button-small": "var(--web-button-small-font-family)",
        "web-heading-desktop-h1-bold":
          "var(--web-heading-desktop-h1-bold-font-family)",
        "web-heading-desktop-h3-bold":
          "var(--web-heading-desktop-h3-bold-font-family)",
        "web-heading-desktop-h5-bold":
          "var(--web-heading-desktop-h5-bold-font-family)",
        "web-heading-desktop-h5-regular":
          "var(--web-heading-desktop-h5-regular-font-family)",
        "web-heading-desktop-h6-bold":
          "var(--web-heading-desktop-h6-bold-font-family)",
        "web-subtitle-subtitle-2-medium":
          "var(--web-subtitle-subtitle-2-medium-font-family)",
        sans: [
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
    container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },
  },
  plugins: [],
  darkMode: ["class"],
};
