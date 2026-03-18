/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        slate: {
          950: '#070b14',
        },
        brand: {
          50: '#eef8ff',
          100: '#d6efff',
          200: '#abdfff',
          300: '#73c8ff',
          400: '#35aefe',
          500: '#0d95ef',
          600: '#0076cc',
          700: '#025fa5',
          800: '#085085',
          900: '#0d446d',
        },
        accent: {
          500: '#14b8a6',
          600: '#0f9f91',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        display: ['Sora', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px rgba(15, 23, 42, 0.08)',
        panel: '0 24px 80px rgba(15, 23, 42, 0.12)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(circle at top left, rgba(13,149,239,0.22), transparent 34%), radial-gradient(circle at 80% 10%, rgba(20,184,166,0.18), transparent 26%), linear-gradient(135deg, rgba(7,11,20,1) 0%, rgba(12,20,36,1) 50%, rgba(8,16,32,1) 100%)',
      },
    },
  },
  plugins: [],
}
