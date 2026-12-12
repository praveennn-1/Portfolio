/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        desk: '#25231F',
        surface: '#312E28',
        khaki: '#6A5E3B',
        clay: '#5E4337',
        peach: '#E38D6B',
        sage: '#C8D8BE',
        slateAccent: '#8FB3D9',
        cream: '#EFECE6',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        hand: ['"Caveat"', 'cursive'],
      },
    },
  },
  plugins: [],
}
