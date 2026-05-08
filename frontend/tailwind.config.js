/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mint: {
          50: '#EBF5EB',
          100: '#D1EAD1',
          200: '#A8D6A8',
          300: '#7DC17D',
          400: '#62B562',
          500: '#3EA33E',
          600: '#2D8C3A',
          700: '#1F6B2E',
          800: '#1A5525',
          900: '#14431D',
        },
        surface: '#F0F5F0',
        card: '#FFFFFF',
        border: '#D6E3D6',
        'text-primary': '#1A1A1A',
        'text-secondary': '#4A5568',
        heading: '#263A33',
        'card-title': '#33443D',
        analysis: '#FF9896',
        'accent-blue': '#6DABDE',
        'accent-yellow': '#FAE260',
        'accent-coral': '#FF9896',
        'accent-pink': '#F3BDD5',
      },
      fontFamily: {
        sans: ['Inter', 'PingFang SC', 'Microsoft YaHei', 'Noto Sans SC', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '20px',
      },
    },
  },
  plugins: [],
}
