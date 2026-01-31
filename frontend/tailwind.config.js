import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg:{
          amber: "#1A1100",
          matrix: "#031E11",
          toxic: "#0A1100",
          ghost: "#050508"
        }
        ,
        text:{
          amber: "#FFBB00",
          matrix: "#14FDCE",
          toxic: "#CCFF00",
          ghost: "#D1EAFF"
        }
      },
      fontFamily: {
        sans: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [daisyui,
    function({ addVariant }) {
      addVariant('amber', '.amber &');
      addVariant('matrix', '.matrix &');
      addVariant('toxic', '.toxic &');
      addVariant('ghost', '.ghost &')},
      ],
  daisyui: {
    themes: [ "light",
      "dark",
      "cupcake",
      "bumblebee",
      "emerald",
      "corporate",
      "synthwave",
      "retro",
      "cyberpunk",
      "valentine",
      "halloween",
      "garden",
      "forest",
      "aqua",
      "lofi",
      "pastel",
      "fantasy",
      "wireframe",
      "black",
      "luxury",
      "dracula",
      "cmyk",
      "autumn",
      "business",
      "acid",
      "lemonade",
      "night",
      "coffee",
      "winter",
      "dim",
      "nord",
      "sunset",],
  },
};