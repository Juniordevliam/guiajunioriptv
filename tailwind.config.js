/** @type {import('tailwindcss').Config} */
export default {
  content: ['./autosell.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#F4F7F5',
        foreground: '#172B29',
        primary: { DEFAULT: '#102F30', foreground: '#FFFFFF' },
        secondary: '#174344',
        accent: '#245C54',
        mint: '#B8F2D0',
        muted: { DEFAULT: '#E9EFEC', foreground: '#71817D' },
        card: '#FFFFFF',
        border: '#DCE5E0',
      },
      boxShadow: { soft: '0 4px 24px -12px rgb(16 47 48 / 18%)' },
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
}
