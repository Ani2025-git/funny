/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        abyss: '#070b14',
        courtCard: '#0e1526',
        ivoryPaper: '#fbf7ed',
        ivoryShade: '#f2ead9',
        goldGlow: '#d4af37',
        goldBright: '#f1cf65',
        crimsonGlow: '#b91c1c',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        cursive: ['"Dancing Script"', 'cursive'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
