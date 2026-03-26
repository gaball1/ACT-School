/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
        },
        secondary: "#6366f1",
        accent: "#14b8a6",
        success: "#16a34a",
        danger: "#dc2626",
        brand: {
          orange: "#f59e0b",
          "orange-deep": "#ea580c",
          navy: "#0c1e3d",
          "sky-soft": "#e0f2fe",
        },
      },
      fontFamily: {
        sans: [
          '"DM Sans"',
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
      },
      boxShadow: {
        sm: "0 1px 2px 0 rgb(15 23 42 / 0.08)",
        md: "0 8px 18px -6px rgb(15 23 42 / 0.16)",
        lg: "0 20px 30px -12px rgb(15 23 42 / 0.2)",
        xl: "0 28px 45px -18px rgb(15 23 42 / 0.25)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
