/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#EEF2F8',
          100: '#D7E1EF',
          200: '#AEC3DE',
          300: '#86A5CE',
          400: '#5D87BD',
          500: '#3A699F',
          600: '#2C5480',
          700: '#223F62',
          800: '#1B2A4A',
          900: '#10192C',
        },
        gold: {
          50: '#FDF6E7',
          100: '#FAEAC2',
          200: '#F4D48A',
          300: '#EEBE52',
          400: '#E8B23C',
          500: '#D4A017',
          600: '#B3860F',
          700: '#8C690C',
          800: '#664C09',
          900: '#402F05',
        },
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
