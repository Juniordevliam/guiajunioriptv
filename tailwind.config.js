/** @type {import('tailwindcss').Config} */
export default {
  content: ['./autosell.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        primary: 'var(--primary)',
        secondary: 'var(--secondary)',
        complementary: 'var(--complementary)',
        accent: 'var(--accent)',
        muted: 'var(--muted)',
        border: 'var(--border)',
        card: 'var(--card)',
      },
      boxShadow: { panel: '0 5px 24px rgba(16,47,48,0.04)' },
    },
  },
  plugins: [],
};
