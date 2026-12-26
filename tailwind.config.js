/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      colors: {
        navy: {
          50: '#f0f4f8',
          100: '#dce6f0',
          200: '#b9cee0',
          300: '#8aabd0',
          400: '#5a86ba',
          500: '#3a6ba3',
          600: '#2d5487',
          700: '#25446d',
          800: '#1e3772',
          900: '#132a4e',
          950: '#0b1a33',
        },
        teal: {
          50: '#effcfb',
          100: '#d7f6f4',
          200: '#b0ecea',
          300: '#7addda',
          400: '#45c4c4',
          500: '#28a8aa',
          600: '#1e8689',
          700: '#1c6b6e',
          800: '#1d5659',
          900: '#1c484a',
          950: '#0a2e31',
        },
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
        'fade-in': 'fade-in 0.4s ease-out both',
      },
    },
  },
  plugins: [],
};
