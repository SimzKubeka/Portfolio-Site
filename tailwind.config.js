/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bar: "#111111",
        glass: "#E8EEF0",
        frost: "#F6F8F9",
        ink: "#111111",
        muted: "#4A5258",
        cobalt: { DEFAULT: "#1F4FD1", deep: "#1840AE" },
        amber: { DEFAULT: "#D98E1F", ink: "#2A1A04" },
        oxblood: "#7A1F2B",
        bottle: "#2E5A3E",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', "Archivo", "sans-serif"],
        sans: ["Archivo", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      maxWidth: { wall: "1440px" },
    },
  },
  plugins: [],
};
