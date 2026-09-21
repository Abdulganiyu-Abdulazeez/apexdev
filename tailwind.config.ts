import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "var(--bg-main)",
          subtle: "var(--bg-subtle)",
        },
        surface: {
          lowest: "#09090b",
          low: "#121217",
          DEFAULT: "#18181b",
          high: "#27272a",
          highest: "#3f3f46",
          light: "#ffffff",
          "light-subtle": "#f8fafc",
          "light-border": "#e2e8f0",
        },
        arcade: {
          emerald: {
            DEFAULT: "#10b981",
            glow: "#34d399",
            dark: "#064e3b",
            light: "#059669",
          },
          cyan: {
            DEFAULT: "#06b6d4",
            glow: "#38bdf8",
            dark: "#083344",
            light: "#0284c7",
          },
          indigo: {
            DEFAULT: "#6366f1",
            glow: "#818cf8",
            dark: "#312e81",
            light: "#4f46e5",
          },
          violet: {
            DEFAULT: "#8b5cf6",
            glow: "#a78bfa",
            dark: "#4c1d95",
            light: "#7c3aed",
          },
          amber: {
            DEFAULT: "#f59e0b",
            glow: "#fbbf24",
            dark: "#78350f",
            light: "#d97706",
          },
          rose: {
            DEFAULT: "#f43f5e",
            glow: "#fb7185",
            dark: "#881337",
            light: "#e11d48",
          },
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Space Grotesk", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
        display: ["var(--font-space-grotesk)", "sans-serif"],
      },
      boxShadow: {
        "glow-emerald": "0 0 24px -4px rgba(16, 185, 129, 0.45), 0 0 2px 1px rgba(16, 185, 129, 0.8)",
        "glow-cyan": "0 0 24px -4px rgba(6, 182, 212, 0.45), 0 0 2px 1px rgba(6, 182, 212, 0.8)",
        "glow-indigo": "0 0 24px -4px rgba(99, 102, 241, 0.45), 0 0 2px 1px rgba(99, 102, 241, 0.8)",
        "glow-amber": "0 0 24px -4px rgba(245, 158, 11, 0.45), 0 0 2px 1px rgba(245, 158, 11, 0.8)",
        "arcade-card-dark": "0 10px 30px -10px rgba(0, 0, 0, 0.7), 0 0 1px 1px rgba(255, 255, 255, 0.08)",
        "arcade-card-light": "0 10px 30px -10px rgba(99, 102, 241, 0.08), 0 0 1px 1px rgba(0, 0, 0, 0.06)",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "1", filter: "drop-shadow(0 0 8px rgba(16, 185, 129, 0.8))" },
          "50%": { opacity: "0.4", filter: "drop-shadow(0 0 2px rgba(16, 185, 129, 0.2))" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        "pulse-glow": "pulseGlow 2.5s ease-in-out infinite",
        "float-slow": "floatSlow 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
