/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1F4E3D',
          light: '#2E7D5A',
          dark: '#163D2F',
        },
        secondary: '#D4AF37',
        accent: '#00695C',
      },
    },
  },
  plugins: [],
}
