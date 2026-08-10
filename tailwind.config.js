/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gacn: {
          bg: '#0a0a0a',
          sidebar: '#111111',
          card: '#1a1a1a',
          border: '#2a2a2a',
          green: '#22c55e',
          'green-bright': '#4ade80',
          muted: '#6b7280',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

