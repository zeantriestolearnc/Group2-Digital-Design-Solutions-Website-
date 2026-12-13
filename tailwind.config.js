/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#F3F6EE',
        surface: '#FAFBF8',
        meadow: {
          DEFAULT: '#9CC64B',
          hover: '#84AD38',
        },
        charcoal: {
          DEFAULT: '#1B201C',
          secondary: '#262D27',
        },
        muted: '#525B54',
        border: '#DCE3D3',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
