/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#12100e',
        surface: '#1b1714',
        night: '#0b0a09',
        cream: '#f6eee2',
        sand: '#cdbfae',
        amber: '#d9964a',
        glow: '#e0a15a',
        copper: '#b5672c',
        maroon: '#6b1426',
        emerald: '#0f3d33',
        gold: '#b08a4a',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 24px 50px rgba(0, 0, 0, 0.55)',
      },
      backgroundImage: {
        'amber-button': 'linear-gradient(120deg, #e3a35a, #b5672c)',
      },
    },
  },
  plugins: [],
};