import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#102C46",       // Primary navy: header, headings, footer, primary buttons
          ocean: "#1D587A",      // Ocean blue: links, secondary actions
          teal: "#2C8C91",       // Teal: small accents, icons, active states
          sand: "#C89B52",       // Warm sand: subtle dividers, badge borders
          offwhite: "#F4F7F9",   // Off-white: page & alternate section background
          white: "#FFFFFF",      // Pure white: cards, forms
          slate: "#1F2D3A",      // Body text dark slate (WCAG AA compliant)
          muted: "#4F6375",      // Accessible secondary text
          border: "#DCE3E8",     // 1px subtle border
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "Poppins", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        serif: ["var(--font-poppins)", "Poppins", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        poppins: ["var(--font-poppins)", "Poppins", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
      maxWidth: {
        container: "1120px",
      },
      borderRadius: {
        card: "16px",
      },
      lineHeight: {
        relaxedBody: "1.65",
      },
    },
  },
  plugins: [],
};

export default config;
