/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // We enforce dark mode across the application
  theme: {
    extend: {
      colors: {
        darkBg: '#0b0f19',      // Deep slate/navy background for ultra-modern dark mode
        cardBg: '#111827',      // Slightly lighter card background (gray-900)
        cardBorder: '#1f2937',  // Subtle border color for rounded cards
        primary: '#3b82f6',     // Vibrant blue accent
        primaryHover: '#2563eb',// Darker blue on hover
      },
      boxShadow: {
        'glow': '0 0 25px -5px rgba(59, 130, 246, 0.3)', // Custom glowing shadow for primary buttons/cards
      }
    },
  },
  plugins: [],
}
