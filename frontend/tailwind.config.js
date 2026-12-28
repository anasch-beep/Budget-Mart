/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",
        secondary: "#1e40af",
        budgetGreen: "#16a34a",
        budgetYellow: "#eab308",
        budgetRed: "#dc2626"
      }
    },
  },
  plugins: [],
}