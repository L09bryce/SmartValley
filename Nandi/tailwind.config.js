/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Earthy colors inspired by Nandi County
        nature: {
          50: '#f0f7f4',
          100: '#dcf0e5',
          200: '#bce0cf',
          300: '#8fc9b0',
          400: '#5aa88a',
          500: '#3d8c6f', // Primary green
          600: '#2f715a',
          700: '#285b4a',
          800: '#244a3e',
          900: '#203e35',
        },
        waterfall: {
          50: '#ecf9ff',
          100: '#d3efff',
          200: '#b0e1ff',
          300: '#7dd0ff',
          400: '#41b4ff',
          500: '#1596ff', // Water blue
          600: '#0078e8',
          700: '#005fbb',
          800: '#055098',
          900: '#0a437a',
        },
        tea: {
          50: '#f6f8f4',
          100: '#eaefe2',
          200: '#d6e0c8',
          300: '#b8c9a4',
          400: '#9bad7e',
          500: '#7e9263', // Tea plantation green
          600: '#65744f',
          700: '#525a42',
          800: '#454b38',
          900: '#3c4031',
        },
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
