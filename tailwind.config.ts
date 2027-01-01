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
        icdcs: {
          navy: "#0F294A",
          "navy-dark": "#091B33",
          "navy-light": "#1B4070",
          burgundy: "#7A1C24",
          "burgundy-light": "#9B2731",
          green: "#1E6B45",
          "green-light": "#288A5A",
          orange: "#D96B18",
          "orange-light": "#F0822E",
          gold: "#C99A2E",
          "gold-light": "#E3B64B",
          slate: "#475569",
          surface: "#F8FAFC",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "var(--font-sinhala)",
          "var(--font-tamil)",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        sinhala: ["var(--font-sinhala)", "Noto Serif Sinhala", "serif"],
        tamil: ["var(--font-tamil)", "Noto Sans Tamil", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
