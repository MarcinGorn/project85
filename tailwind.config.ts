import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: {
          app: "#050507",
          panel: "#111114",
          elevated: "#19191d"
        },
        fitness: {
          blue: "#5AC8FA",
          green: "#30D158",
          orange: "#FF9F0A",
          red: "#FF453A"
        }
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "SF Pro Text",
          "Inter",
          "Segoe UI",
          "sans-serif"
        ]
      },
      boxShadow: {
        soft: "0 20px 60px rgb(0 0 0 / 0.28)"
      }
    }
  },
  plugins: []
} satisfies Config;
