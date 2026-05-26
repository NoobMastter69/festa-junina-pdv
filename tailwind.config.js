/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        junina: {
          brown: '#6B2D0E',
          orange: '#C2500A',
          yellow: '#F5A623',
          red: '#C0392B',
          green: '#27AE60',
          blue: '#2980B9',
          purple: '#8E44AD',
        },
      },
      keyframes: {
        swing: {
          '0%, 100%': { transform: 'rotate(-4deg)' },
          '50%': { transform: 'rotate(4deg)' },
        },
        swingAlt: {
          '0%, 100%': { transform: 'rotate(4deg)' },
          '50%': { transform: 'rotate(-4deg)' },
        },
      },
      animation: {
        swing: 'swing 2.5s ease-in-out infinite',
        'swing-alt': 'swingAlt 2.5s ease-in-out infinite',
        'swing-slow': 'swing 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
