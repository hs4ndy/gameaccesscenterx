/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Surfaces — pure black base, two raised steps
        s0: '#000000',
        s1: '#0d0d0d',
        s2: '#111111',
        line: '#1e1e1e',
        line2: '#2a2a2a',

        // 3-step text ramp. fg3 is DECORATION ONLY — too dim to read.
        fg: '#f0f4f8',
        fg2: '#7a8694',
        fg3: '#3d4450',

        // One accent, plus a hue per data category
        accent: '#3fb950',
        blue: '#4f8ef7',
        purple: '#a855f7',
        amber: '#f5a623',
        red: '#f85149',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
}
