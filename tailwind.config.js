/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#278bc4',
          dark:    '#1b6f9e',
          light:   '#49a8d7',
        },
        accent: {
          DEFAULT: '#278bc4',
          hover:   '#278bc4',
        },
      },
      boxShadow: {
        header: '0 6px 24px rgba(0,0,0,0.10)',
        cta:    '0 4px 14px rgba(39,139,196,0.25)',
        'cta-hover': '0 6px 20px rgba(39,139,196,0.35)',
      },
      keyframes: {
        'slide-in': {
          '0%':   { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'fade-down': {
          '0%':   { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'slide-in':  'slide-in 0.35s cubic-bezier(0.4,0,0.2,1) forwards',
        'fade-down': 'fade-down 0.25s ease forwards',
      },
    },
  },
  plugins: [],
};