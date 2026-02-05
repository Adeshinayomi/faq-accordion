/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*html'],
  theme: {
    extend: {
      colors:{
        White: "hsl(0, 100%, 100%)",
        Purple100: "hsl(275, 100%, 97%)",
        Purple600: "hsl(292, 16%, 49%)",
        Purple950: "hsl(292, 42%, 14%)"
      },
      fontFamily:{
        worksans:['Work Sans','san-serif'],
      }
    },
  },
  plugins: [],
}

