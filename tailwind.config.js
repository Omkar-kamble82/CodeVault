import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#121214",
        surface: "#1a1a22",
        "surface-raised": "#262630",
        border: "#333340",
        "border-hover": "#00E5FF",
        accent: "#00E5FF",
        easy: "#00FF88",
        medium: "#FFD700",
        hard: "#FF4444",
        muted: "#a1a1aa",
        disabled: "#71717a",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      boxShadow: {
        neon: "0 0 10px rgba(0, 229, 255, 0.35)",
        "neon-strong": "0 0 15px rgba(0, 229, 255, 0.6)",
      }
    },
  },
  plugins: [
    typography,
  ],
}
