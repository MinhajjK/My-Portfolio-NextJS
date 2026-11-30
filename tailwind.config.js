/** @type {import('tailwindcss').Config} */
// Tailwind only supplies its reset (preflight); the page's styles live in src/styles/globals.css.
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {} },
  plugins: [],
};
