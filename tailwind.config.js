import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily:{
        "Protest-Guerrilla":"'Protest Guerrilla', sans-serif"
      },
      colors:{
        "primary":"#00a8e8",
        "secondary":"#002340",
      }
    },
  },
  plugins: [
    daisyui,
    require("tailwind-scrollbar")
  ],
}