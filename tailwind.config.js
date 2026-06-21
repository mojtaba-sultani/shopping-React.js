/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        'coustom-purple':'#717FE0',
        'dark':'#141414'
      }
    },
  },
  plugins: [],
}

