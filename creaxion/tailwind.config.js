/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter Variable', 'Inter', 'sans-serif'],
        display: ['Inter Variable', 'Inter', 'sans-serif'],
        mono: ['Inter Variable', 'Inter', 'monospace'],
      },
    },
  },
  plugins: [],
}
