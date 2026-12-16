import type { Config } from "tailwindcss";

const config: Config = {
  // Hover styles only on devices that can really hover, so they never get "stuck" after a tap on phones
  future: { hoverOnlyWhenSupported: true },
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0E1424",
        panel: "#151C31",
        line: "#252E4A",
        fg: "#E8ECF5",
        muted: "#8B95B0",
        accent: "#7CC4FF",
        warm: "#FFC857",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "palette-in": {
          from: { opacity: "0", transform: "translateY(-8px) scale(0.98)" },
          to: { opacity: "1", transform: "none" },
        },
        "palette-out": {
          from: { opacity: "1", transform: "none" },
          to: { opacity: "0", transform: "translateY(-8px) scale(0.98)" },
        },
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        "fade-out": { from: { opacity: "1" }, to: { opacity: "0" } },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "palette-in": "palette-in 160ms ease-out",
        "palette-out": "palette-out 120ms ease-in forwards",
        "fade-in": "fade-in 160ms ease-out",
        "fade-out": "fade-out 120ms ease-in forwards",
      },
    },
  },
  plugins: [],
};

export default config;
