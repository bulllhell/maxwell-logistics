/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand red — from the Maxwell logo
        brand: {
          50:  "#FFF1F1",
          100: "#FFE0E0",
          200: "#FFC4C4",
          300: "#FF9B9B",
          400: "#F86A6A",
          500: "#E63946", // primary
          600: "#CB2231",
          700: "#A81A27",
          800: "#871822",
          900: "#5F0F17",
        },
        // Warm peach — backgrounds & soft chips
        peach: {
          100: "#FFF0E6",
          200: "#FFE0CC",
          300: "#FFCBA8",
        },
        // Soft pink — secondary accent
        rose: {
          300: "#FF9FB2",
          400: "#FF7A96",
          500: "#F65C82",
        },
        cream: "#FFF8F3", // page background
        ink:   "#2A1013", // warm near-black text
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        card: "0 4px 20px -6px rgba(203, 34, 49, 0.15)",
        cardHover: "0 12px 32px -8px rgba(203, 34, 49, 0.28)",
      },
    },
  },
  plugins: [],
}