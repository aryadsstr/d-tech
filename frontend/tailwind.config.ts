import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#00E0FF",
        secondary: "#1E3A8A",
        accent: "#2563EB",
        dark: "#0A0F1F",
        surface: "#0F1629",
        light: "#E2E8F0",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      keyframes: {
        "float-glow": {
          "0%, 100%": { filter: "drop-shadow(0 0 10px #00E0FFaa)", transform: "translateY(0)" },
          "50%": { filter: "drop-shadow(0 0 25px #00E0FF)", transform: "translateY(-10px)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "float-glow": "float-glow 4s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
