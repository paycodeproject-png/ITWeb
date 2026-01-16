/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        dmSans: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        primary: {
          DEFAULT: '#1e1b4b',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#ccf381',
          foreground: '#1e1b4b',
        },
        accent: {
          DEFAULT: '#4338ca',
          foreground: '#ffffff',
        },
        background: {
          light: '#f8fafc',
          dark: '#020617',
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};