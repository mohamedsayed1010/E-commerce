/** @type {import('tailwindcss').Config} */


export default {
  
   content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/flowbite/**/*.js",
  ],
  theme: {
    extend: {
      colors:{
        'main' : '#0aad0a',
        'light' : '#f0f3f2 '
      }
    },
  },
  plugins: [
     'flowbite/plugin'
  ],
}

