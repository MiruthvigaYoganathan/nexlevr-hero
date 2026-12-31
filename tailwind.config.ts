import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F6F0E6",
        "cream-soft": "#FBF7F0",
        "cream-border": "#E5D9C8",
        ink: "#141312",
        "ink-muted": "#5C564E",
        "nex-red": "#D63B2F",
        "nex-red-dark": "#B72D22",
        "nex-gold": "#F4B433",
      },
      fontFamily: {
        sans: ["Satoshi", "system-ui", "sans-serif"],
      },
      boxShadow: {
        tactile: "0 10px 30px -12px rgba(20, 19, 18, 0.10)",
        "tactile-lg": "0 20px 50px -20px rgba(20, 19, 18, 0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
