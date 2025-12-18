/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        base: '#0f172a',
        panel: '#0b1221',
        card: '#131c31',
        primary: '#4ade80',
        primaryStrong: '#22c55e',
        danger: '#f87171',
        text: '#e2e8f0',
        muted: '#94a3b8',
        border: 'rgba(148, 163, 184, 0.2)',
      },
      boxShadow: {
        card: '0 12px 30px rgba(0, 0, 0, 0.25)',
        modal: '0 20px 60px rgba(0, 0, 0, 0.35)',
      },
      borderRadius: {
        pill: '999px',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
