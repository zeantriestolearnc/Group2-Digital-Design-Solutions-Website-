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
      boxShadow: {
        bento:
          '0 1px 0 rgba(255, 255, 255, 0.9) inset, 0 2px 4px rgba(27, 32, 28, 0.04), 0 12px 28px -10px rgba(27, 32, 28, 0.09)',
        'bento-dark':
          '0 1px 0 rgba(255, 255, 255, 0.08) inset, 0 4px 10px rgba(27, 32, 28, 0.16), 0 18px 34px -12px rgba(27, 32, 28, 0.34)',
        pill:
          '0 1px 0 rgba(255, 255, 255, 0.45) inset, 0 2px 6px rgba(27, 32, 28, 0.10)',
        'tactile-sm':
          '0 1px 0 rgba(255, 255, 255, 0.75) inset, 0 1px 2px rgba(27, 32, 28, 0.05)',
      },
      backgroundImage: {
        'dot-matrix':
          'radial-gradient(#DCE3D3 1.15px, transparent 1.15px)',
        'dot-matrix-dark':
          'radial-gradient(rgba(156, 198, 75, 0.16) 1.15px, transparent 1.15px)',
      },
      backgroundSize: {
        'dot-sm': '16px 16px',
        'dot-md': '22px 22px',
      },
      letterSpacing: {
        display: '-0.03em',
      },
    },
  },
  plugins: [],
}
