/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        talimi: {
          dark: '#0B1220',
          navy: '#0F1C2E',
          blue: '#1E3A5F',
          accent: '#3B82F6',
          yellow: '#FBBF24',
          gold: '#F59E0B',
          card: '#152238',
          muted: '#94A3B8',
          bot: '#60A5FA',
          mint: '#34D399',
        }
      },
      fontFamily: {
        sans: ['Nunito', 'system-ui', 'sans-serif'],
        display: ['"Baloo 2"', 'Nunito', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-yellow': '0 0 20px rgba(251, 191, 36, 0.3)',
        'glow-blue': '0 0 20px rgba(59, 130, 246, 0.3)',
      }
    },
  },
  plugins: [],
}
