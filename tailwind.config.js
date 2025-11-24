/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#ffffff", // Warm/Neutral white
        foreground: "#1d1d1f", // Soft black
        muted: "#f5f5f7", // Apple gray
        "muted-foreground": "#86868b",
        primary: "#000000",
        "primary-foreground": "#ffffff",
        secondary: "#f5f5f7",
        "secondary-foreground": "#1d1d1f",
        accent: "#0071e3", // Apple blue
        "accent-foreground": "#ffffff",
        border: "#e5e5ea",
      },
      fontFamily: {
        sans: [
          "SF Pro Display",
          "SF Pro Text",
          "Inter",
          "system-ui",
          "sans-serif",
        ],
      },
      borderRadius: {
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.5rem",
      },
    },
  },
  plugins: [],
}
