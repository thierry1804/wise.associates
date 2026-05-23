/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1A2B5F',
          50: '#E8EBF5',
          100: '#C5CCDF',
          200: '#9FADC9',
          300: '#788EB3',
          400: '#526F9D',
          500: '#2C5087',
          600: '#1A2B5F',
          700: '#152449',
          800: '#101C38',
          900: '#0A1227',
        },
        gold: {
          DEFAULT: '#D4A843',
          50: '#FBF4E3',
          100: '#F5E4B8',
          200: '#EFD38D',
          300: '#E9C262',
          400: '#E3B137',
          500: '#D4A843',
          600: '#B8902E',
          700: '#9C7819',
          800: '#806004',
          900: '#644800',
        },
      },
      fontFamily: {
        sans: ['Bricolage Grotesque', 'system-ui', 'sans-serif'],
      },
      animation: {
        'bounce-slow': 'bounceSlow 2s ease-in-out infinite',
      },
      keyframes: {
        bounceSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(6px)' },
        },
      },
    },
  },
  plugins: [],
};
