/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        atc: {
          dark: '#0a0f1e',
          navy: '#0d1635',
          blue: '#1a2d6e',
          accent: '#3b82f6',
          green: '#22c55e',
          red: '#ef4444',
          amber: '#f59e0b',
          muted: '#64748b',
        }
      }
    },
  },
  plugins: [],
}