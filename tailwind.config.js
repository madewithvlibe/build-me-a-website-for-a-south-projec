/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#faf8f5',
          100: '#f5f1ea',
          200: '#e8dfd0',
          300: '#d9c9b0',
          400: '#c9b090',
          500: '#b89770',
          600: '#a17d5a',
          700: '#7f6147',
          800: '#5d4735',
          900: '#3b2e23',
        },
        earth: {
          50: '#f9f7f4',
          100: '#f0ebe3',
          200: '#ddd1bf',
          300: '#c6b49b',
          400: '#ad9677',
          500: '#8f7856',
          600: '#715f44',
          700: '#574833',
          800: '#3d3223',
          900: '#241e15',
        },
        safari: {
          50: '#f4f3ed',
          100: '#e6e4d7',
          200: '#ccc7af',
          300: '#aea786',
          400: '#8e865e',
          500: '#6d6540',
          600: '#554f33',
          700: '#3e3926',
          800: '#29241a',
          900: '#15120e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      fontWeight: {
        thin: '100',
        extralight: '200',
        light: '300',
      },
    },
  },
  plugins: [],
};
