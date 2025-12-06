/** @type {import('tailwindcss').Config} */
module.exports = {
  // CRITICAL: Ensure this path is correct for scanning your React files
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}