import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#070B14", // page background — deep navy-black
        surface: "#0C1120", // raised cards
        "surface-2": "#111831", // hover / active surfaces
        line: "rgba(148, 163, 198, 0.10)", // hairline borders
        gold: {
          DEFAULT: "#E2B53E",
          soft: "#C9A227",
          dim: "rgba(226, 181, 62, 0.12)",
        },
        azure: {
          DEFAULT: "#5B8DEF",
          dim: "rgba(91, 141, 239, 0.10)",
        },
        fg: {
          DEFAULT: "#E8EAF2",
          muted: "#8B93A9",
          faint: "#5A6178",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        card: "0 1px 0 rgba(255,255,255,0.03) inset, 0 8px 30px rgba(0,0,0,0.35)",
        glow: "0 0 0 1px rgba(226,181,62,0.25), 0 8px 40px rgba(226,181,62,0.06)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
