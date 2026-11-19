/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef2f8',
          100: '#d4ddee',
          200: '#a9bcdd',
          300: '#7e97cc',
          400: '#4f72b8',
          500: '#2f56a0',
          600: '#1f3f82',
          700: '#162f63',
          800: '#102249',
          900: '#0a1730',
          950: '#060e1f',
        },
        gold: {
          50: '#fbf7ec',
          100: '#f5ebcf',
          200: '#ecd49c',
          300: '#e3bd69',
          400: '#d9a73c',
          500: '#c8902a',
          600: '#a97122',
          700: '#85541f',
          800: '#5f3d1d',
          900: '#3d2917',
        },
        cream: '#faf8f3',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(16,34,73,0.08), 0 4px 16px rgba(16,34,73,0.06)',
        cardHover: '0 8px 28px rgba(16,34,73,0.14)',
        navy: '0 8px 30px rgba(10,23,48,0.35)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'slide-down': {
          '0%': { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'fade-in': 'fade-in 0.5s ease-out both',
        'scale-in': 'scale-in 0.3s ease-out both',
        'slide-down': 'slide-down 0.25s ease-out both',
        marquee: 'marquee 28s linear infinite',
        'pulse-ring': 'pulse-ring 2s ease-out infinite',
      },
    },
  },
  plugins: [],
};
