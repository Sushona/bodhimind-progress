/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bodhi-gold': '#C9A227',
        'bodhi-gold-light': '#E8C766',
        'bodhi-navy-deep': '#0D1B2A',
        'bodhi-navy': '#1C2541',
        'bodhi-cream': '#F7F1E6',
      },
      fontFamily: {
        'serif': ['Georgia', 'Cambria', 'serif'],
      },
    },
  },
  plugins: [],
}