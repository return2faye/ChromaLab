import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "SFMono-Regular", "Consolas", "monospace"],
      },
      boxShadow: {
        glow: "0 0 36px rgba(45, 212, 191, 0.18)",
        panel: "0 24px 80px rgba(0, 0, 0, 0.42)",
      },
      backgroundImage: {
        "radial-console":
          "radial-gradient(circle at 18% 18%, rgba(20, 184, 166, 0.2), transparent 27%), radial-gradient(circle at 82% 12%, rgba(168, 85, 247, 0.18), transparent 26%), radial-gradient(circle at 50% 88%, rgba(59, 130, 246, 0.14), transparent 30%)",
      },
    },
  },
  plugins: [],
} satisfies Config;
