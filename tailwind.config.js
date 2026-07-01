/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050816",
        secondary: "#0B1120",
        primary: "#00B8FF",
        accent: "#36D9FF",
        textColor: "#F8FAFC",
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      borderRadius: {
        grow: "16px",
      },
      boxShadow: {
        glow: "0 0 15px rgba(0, 184, 255, 0.35)",
        accentGlow: "0 0 15px rgba(54, 217, 255, 0.35)",
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
      },
      backdropBlur: {
        glass: "12px",
      }
    },
  },
  plugins: [],
}
