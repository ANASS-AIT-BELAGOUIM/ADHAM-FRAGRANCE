export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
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
        display: ["Cormorant Garamond", "serif"],
        sans: ["Manrope", "sans-serif"],
      },
      boxShadow: {
        soft: "0 22px 55px rgba(210, 151, 9, 0.12)",
        card: "0 18px 42px rgba(28, 22, 8, 0.1)",
        bottle: "0 30px 90px rgba(28, 22, 8, 0.12)",
      },
      backgroundImage: {
        "gold-glow":
          "radial-gradient(circle at top, rgba(247, 221, 43, 0.32), transparent 42%)",
      },
    },
  },
  plugins: [],
};
