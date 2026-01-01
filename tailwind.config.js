/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    screens: {
      xs:"300px",
  sm: "640px",   // small devices
  md: "768px",   // tablets
  lg: "1024px",  // laptops
  xl: "1280px",  // desktops
  "2xl": "1536px" // large screens
},
    extend: {
      colors:{
        rky:"blue"
      },
      margin:{
        all20:"20px"
      }
    },
  },
  plugins: [],
};
