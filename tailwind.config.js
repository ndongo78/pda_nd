/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**', './components/**/*.{js,ts,tsx}'],

  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#3490dc',
        secondary: '#ffed4a',
        accent: '#e3342f',
        bgColor: '#ffffff',
        borderColor: '#e5e7eb',
      },
    },
  },
  plugins: [],
};
