/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    borderRadius: {
      none: '0px',
      DEFAULT: '0px',
    },
    extend: {
      colors: {
        beige: '#E3E2DE',
        ink: '#1B0E0D',
        red: '#C72A09',
        neon: '#31EF07',
        brown: '#61220F',
        line: '#D9D9D9',
      },
      fontFamily: {
        display: ['"Clash Grotesk"', 'sans-serif'],
        sans: ['"General Sans"', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      transitionTimingFunction: {
        brutal: 'cubic-bezier(0.165, 0.84, 0.44, 1)',
      },
    },
  },
  plugins: [],
};
