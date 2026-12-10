/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        studio: {
          bg: '#09090b',
          panel: '#111114',
          line: '#27272a',
          muted: '#a1a1aa',
          lime: '#c4f56a',
        },
      },
      boxShadow: {
        glow: '0 0 40px rgba(196, 245, 106, 0.10)',
      },
    },
  },
  plugins: [],
}