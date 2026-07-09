import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        forest: '#1f3b2d',
        forestDark: '#112218',
        gold: '#b8995b',
        cream: '#f7f3e8',
        ink: '#171717'
      },
      boxShadow: {
        luxe: '0 24px 70px rgba(17, 34, 24, .14)',
        gold: '0 14px 40px rgba(184, 153, 91, .22)'
      },
      fontFamily: {
        display: ['Georgia', 'Times New Roman', 'serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
export default config;
