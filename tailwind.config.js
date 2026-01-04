/** @type {import('tailwindcss').Config} */
import tailwindSafeAreasPlugin from 'tailwindcss-safe-area'

module.exports = {
  prefix: '',
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {}
  },
  plugins: [
    // 安全区域
    tailwindSafeAreasPlugin
  ]
}
