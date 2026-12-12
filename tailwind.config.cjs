const {
  default: flattenColorPalette,
} = require("tailwindcss/lib/util/flattenColorPalette");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bgDark: "#050505",
        accentBlue: "#F6C64B", // gold (kept key name for compatibility)
        cardDark: "#0D0D0D",
        cardDarkHover: "#151515",
        borderDark: "#27221A",
        textMuted: "#F0E0B8",
        textLight: "#FFFDF9",
      },
      fontFamily: {
        display: ["'Poppins'", "'Segoe UI'", "sans-serif"],
        body: ["'Poppins'", "'Segoe UI'", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        'glow-gradient': 'radial-gradient(circle at center, rgba(246, 198, 75, 0.2) 0%, transparent 70%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        aurora: "aurora 60s linear infinite",
      },
      keyframes: {
        aurora: {
          from: {
            backgroundPosition: "50% 50%, 50% 50%",
          },
          to: {
            backgroundPosition: "350% 50%, 350% 50%",
          },
        },
      },
    },
  },
  plugins: [addVariablesForColors],
};

// This plugin adds each Tailwind color as a global CSS variable, e.g. var(--gray-200).
function addVariablesForColors({ addBase, theme }) {
  let allColors = flattenColorPalette(theme("colors"));
  let newVars = Object.fromEntries(
    Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
  );

  addBase({
    ":root": newVars,
  });
}
