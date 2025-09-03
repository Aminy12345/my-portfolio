import type { Config } from 'tailwindcss';

const withAlpha = (v: string) => `rgb(var(${v}) / <alpha-value>)`;

export default {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          100: withAlpha('--primary-100'),
          200: withAlpha('--primary-200'),
          300: withAlpha('--primary-300'),
          DEFAULT: withAlpha('--primary-200'),
        },
        secondary: {
          100: withAlpha('--secondary-100'),
          200: withAlpha('--secondary-200'),
          300: withAlpha('--secondary-300'),
          DEFAULT: withAlpha('--secondary-100'),
        },
        gray: {
          100: withAlpha('--gray-100'),
          200: withAlpha('--gray-200'),
          300: withAlpha('--gray-300'),
          400: withAlpha('--gray-400'),
          500: withAlpha('--gray-500'),
          600: withAlpha('--gray-600'),
        },
      },
      backgroundImage: {
        'radial-dots':
          'radial-gradient(circle at center, rgba(255,255,255,0.08) 2px, transparent 2px)',
      },
      animation: {
        spinSlow: 'spin 18s linear infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
