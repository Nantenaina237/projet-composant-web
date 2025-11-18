/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Couleurs primaires
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#2594C4',
          600: '#145474',
          700: '#0f4258',
          800: '#0a3345',
          900: '#062532',
        },
        tertiary: {
          50: '#f7fee7',
          100: '#ecfccb',
          200: '#d9f99d',
          300: '#C8DD97',
          400: '#a3e635',
          500: '#84cc16',
          600: '#65a30d',
          700: '#4d7c0f',
          800: '#3f6212',
          900: '#365314',
        },
        // Couleurs de background
        background: {
          light: '#ffffff',
          dark: '#0d0d0d', // Changé en noir
        },
        // Couleurs de surface
        surface: {
          light: '#f8fafc',
          dark: '#1a1a1a', // Changé en gris très foncé
        },
        // Couleurs de texte
        text: {
          light: '#1f2937',
          dark: '#ffffff', // Changé en blanc pur
        }
      },
    },
  },
  plugins: [],
}