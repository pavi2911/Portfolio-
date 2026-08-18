/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FDF3EC",
        nearblack: "#1A1A1A",
        accent: "#F4D444",
        pastel: {
          lavender: "#D9C9F5",
          blue: "#B9D6F2",
          coral: "#F4B7A6",
          yellow: "#F5E28A",
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Clash Display', 'General Sans', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
