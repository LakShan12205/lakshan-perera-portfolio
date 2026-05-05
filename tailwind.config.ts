import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          950: "#030711",
          900: "#06101e",
          800: "#0d1a2e",
          700: "#123053",
          500: "#2f7df6",
          400: "#58a6ff",
          300: "#7cf7c8"
        }
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(88, 166, 255, 0.12), 0 24px 80px rgba(7, 15, 32, 0.65)",
        "glow-soft": "0 16px 60px rgba(47, 125, 246, 0.16)"
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(88,166,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(88,166,255,0.08) 1px, transparent 1px)"
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulseGlow: "pulseGlow 4.2s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.04)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
