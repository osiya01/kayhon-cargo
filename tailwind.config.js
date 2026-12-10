/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { brand: '#F58216', brand2: '#F36F0B', green: '#123D2B', green2: '#174A35', paper: '#F8F8F6', mist: '#F0F1ED', ink: '#171A18' },
    fontFamily: { sans: ['"Manrope Variable"', 'Manrope', 'system-ui', 'sans-serif'] },
  } },
  plugins: [],
};
