/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./views/**/*.{html,js,ejs}"],
  theme: {
    extend: {
      colors: {
        primary: '#0047AB',
        'background-light': '#ffffff',
        'background-dark': '#0B1220',
        'slate-custom': '#64748b',
      }
    },
  },
  plugins: [],
}
