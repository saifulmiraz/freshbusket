/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#f0f7f3",
          100: "#d9eee2",
          200: "#b3ddc5",
          300: "#7ec4a0",
          400: "#4CAF50",
          500: "#2e9e52",
          600: "#1f7d3e",
          700: "#1A3D2B",
          800: "#163324",
          900: "#112a1d",
        },
        cream: "#FAF7F2",
        amber: {
          400: "#FBBF24",
          500: "#F59E0B",
          600: "#D97706",
        }
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
      },
      animation: {
        "bounce-once": "bounce 0.6s ease",
        "slide-up": "slideUp 0.3s ease-out",
        "fade-in": "fadeIn 0.2s ease-out",
      },
      keyframes: {
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: 0 },
          "100%": { transform: "translateY(0)", opacity: 1 },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};
