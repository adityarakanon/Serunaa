/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        seagreen: {
          50: '#f2f8f4',
          100: '#e1f0e5',
          200: '#c5e2ce',
          300: '#9ecfae',
          400: '#6eb588',
          500: '#2e8b57', // Sea Green Primary
          600: '#237346',
          700: '#1d5c39',
          800: '#194a30',
          900: '#153d28',
        },
        primary: {
          50: '#f2f8f4',
          100: '#e1f0e5',
          200: '#c5e2ce',
          300: '#9ecfae',
          400: '#6eb588',
          500: '#2e8b57',
          600: '#237346',
          700: '#1d5c39',
          800: '#194a30',
          900: '#153d28',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
        script: ['Dancing Script', 'cursive'],
      },
      boxShadow: {
        'card': '0 4px 16px -2px rgba(29, 92, 57, 0.06)',
        'floating': '0 12px 28px -4px rgba(46, 139, 87, 0.25)',
      }
    },
  },
  plugins: [],
}
