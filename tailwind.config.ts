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
        brand: {
          primary: "#D29709",
          secondary: "#F7DD2B",
          white: "#FFFFFF",
          ink: "#1C1608",
          cream: "#FFF9EE",
          line: "#F2E7CA",
        },
      },
      fontFamily: {
        display: ["Dancing Script", "cursive"],
        sans: ["var(--font-manrope)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 50px rgba(210, 151, 9, 0.12)",
        card: "0 16px 35px rgba(28, 22, 8, 0.08)",
      },
      backgroundImage: {
        "gold-glow":
          "radial-gradient(circle at top, rgba(247, 221, 43, 0.32), transparent 42%)",
      },
    },
  },
  plugins: [],
};

export default config;
