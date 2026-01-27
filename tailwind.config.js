/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        telegram: {
          bg: '#0088cc',
          text: '#ffffff',
          secondary: '#64b5f6',
        }
      }
    },
  },
  plugins: [],
}
