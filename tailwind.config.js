/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        scripture: {
          50: '#faf8f5',
          100: '#f5f0e6',
          200: '#e8dcc6',
          300: '#d4c19e',
          400: '#c0a576',
          500: '#a98b56',
          600: '#8b6f44',
          700: '#6d5636',
          800: '#5a472e',
          900: '#4a3b27',
        },
        accent: {
          hebrew: '#8B4513',
          greek: '#1e40af',
          commentary: '#065f46',
        }
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        hebrew: ['SBL Hebrew', 'Ezra SIL', 'serif'],
        greek: ['SBL Greek', 'Gentium', 'serif'],
      },
    },
  },
  plugins: [],
}
