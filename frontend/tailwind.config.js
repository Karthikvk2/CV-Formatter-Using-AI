/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'palatino': ['"Palatino Linotype"', 'Book Antiqua', 'Palatino', 'serif']
      }
    },
  },
  plugins: [],
}