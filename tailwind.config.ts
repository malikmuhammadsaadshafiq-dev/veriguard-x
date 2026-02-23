import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: '#6366F1',
        secondary: '#EC4899',
      },
      borderRadius: {
        custom: '6px',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}
export default config
