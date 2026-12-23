/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#D9653B",
          "orange-hover": "#BF532C",
          "orange-soft": "#FBECE6",
          dark: "#1A4A4B",
          "dark-light": "#246364",
          bg: "#F8F6F0",
          surface: "#FAF9F5",
          card: "#F0ECE1",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        growBar: {
          "0%": { transform: "scaleY(0)", transformOrigin: "bottom" },
          "100%": { transform: "scaleY(1)", transformOrigin: "bottom" },
        },
      },
      animation: {
        "fade-in-up": "fadeInUp 0.7s ease-out forwards",
        "fade-in-up-delay-1": "fadeInUp 0.7s ease-out 0.15s forwards",
        "fade-in-up-delay-2": "fadeInUp 0.7s ease-out 0.3s forwards",
        float: "float 4s ease-in-out infinite",
        "grow-bar": "growBar 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards",
      },
    },
  },
  plugins: [],
};
