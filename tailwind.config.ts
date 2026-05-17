import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        warm: {
          page: "#d8d2ca",
          shell: "#f2f0ea",
          ivory: "#fbfaf5",
          beige: "#d8c5a5",
          sand: "#e6d3b1",
          caramel: "#8c6a5d",
        },
        sage: {
          deep: "#26372f",
          olive: "#3e5c50",
          muted: "#6f7f68",
          soft: "#a3b18a",
          mist: "#e8ece1",
        },
      },
      fontFamily: {
        sans: ["var(--font-josefin)", "Arial", "sans-serif"],
        arabic: ["var(--font-cairo)", "Arial", "sans-serif"],
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
      },
      boxShadow: {
        luxury: "0 36px 90px rgba(38, 55, 47, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
