/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          light:  '#1E3A5F',
          DEFAULT:'#0A1628',
          dark:   '#060E18',
          deeper: '#030810',
        },
        gold: {
          50:  '#FDF8EC',
          100: '#FAF0D0',
          200: '#F3DFA0',
          300: '#EAC96A',
          400: '#E0B040',
          DEFAULT: '#C9A84C',
          600: '#A07830',
          700: '#7A5C20',
        },
        saffron: {
          light:   '#F0A060',
          DEFAULT: '#E8873A',
          dark:    '#C06020',
        },
        pearl:  '#F5F0E8',
        cream:  '#FAF6EE',
        slate:  '#2C4A6E',
      },
      fontFamily: {
        serif:      ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans:       ['Lato', 'system-ui', 'sans-serif'],
        display:    ['"Cormorant Garamond"', 'serif'],
        devanagari: ['"Noto Serif Devanagari"', 'serif'],
      },
      backgroundImage: {
        'gold-gradient':  'linear-gradient(135deg, #C9A84C 0%, #E8C97A 50%, #C9A84C 100%)',
        'navy-gradient':  'linear-gradient(135deg, #0A1628 0%, #1E3A5F 100%)',
        'hero-overlay':   'linear-gradient(to bottom, rgba(6,14,24,0.65) 0%, rgba(10,22,40,0.85) 100%)',
      },
      boxShadow: {
        'gold':    '0 4px 20px rgba(201,168,76,0.3)',
        'gold-lg': '0 8px 40px rgba(201,168,76,0.4)',
        'navy':    '0 4px 20px rgba(10,22,40,0.5)',
        'elegant': '0 20px 60px rgba(0,0,0,0.15)',
      },
      animation: {
        'shimmer': 'shimmer 3s linear infinite',
        'float':   'float 6s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
