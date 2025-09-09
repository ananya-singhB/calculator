/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        calculator: {
          display: "#111827",
          button: "#374151",
          "button-hover": "#4B5563",
          operator: "#F97316",
          "operator-hover": "#FB923C",
          equals: "#10B981",
          "equals-hover": "#34D399",
          clear: "#6B7280",
          "clear-hover": "#9CA3AF",
        },
      },
      backdropBlur: {
        xl: "20px",
      },
      animation: {
        gradient: "gradient 8s ease infinite",
      },
      keyframes: {
        gradient: {
          "0%, 100%": {
            "background-size": "200% 200%",
            "background-position": "left center",
          },
          "50%": {
            "background-size": "200% 200%",
            "background-position": "right center",
          },
        },
      },
      transformOrigin: {
        center: "center",
      },
      scale: {
        95: "0.95",
      },
      minHeight: {
        24: "6rem",
      },
      fontFamily: {
        calculator: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
      fontSize: {
        "4xl": ["2.25rem", { lineHeight: "2.5rem" }],
      },
      letterSpacing: {
        wider: "0.05em",
      },
      borderRadius: {
        "3xl": "1.5rem",
        "2xl": "1rem",
        xl: "0.75rem",
      },
      boxShadow: {
        "2xl": "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        "inner-lg": "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
