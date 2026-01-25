/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./views/**/*.{html,js,ejs}"],
  theme: {
    extend: {
      colors: {
        primary: '#0047AB', // Royal Blue
        secondary: '#4FA3FF', // Light Blue
        accent: '#00E5FF', // Cyan
        navy: '#0B1220', // Dark Navy
        light: '#F7F9FC', // Light Background
        text: '#1F2937', // Main Text
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
         'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
