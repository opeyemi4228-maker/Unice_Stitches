/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,jsx,mdx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#141414",
        ivory: "#FAF7F2",
        sand: "#EFE7DB",
        stone: "#8A8178",
        gold: { DEFAULT: "#A47C3B", dark: "#86622A" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
      },
      letterSpacing: {
        label: "0.18em",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        slideIn: { from: { transform: "translateX(100%)" }, to: { transform: "translateX(0)" } },
        ticker: {
          "0%, 45%": { transform: "translateY(0)" },
          "50%, 95%": { transform: "translateY(-50%)" },
          "100%": { transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp .7s ease both",
        fadeIn: "fadeIn .5s ease both",
        slideIn: "slideIn .35s cubic-bezier(.2,.8,.2,1) both",
        ticker: "ticker 10s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
