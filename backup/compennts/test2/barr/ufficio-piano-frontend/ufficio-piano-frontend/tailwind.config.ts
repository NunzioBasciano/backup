import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        grotesk: ['Space Grotesk', 'monospace'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        /* Gray */
        gray_10: '#d7d7d7',
        gray_20: '#bcbcbc',
        gray_30: '#9b9b9b',
        gray_40: '#797979',
        gray_50: '#585858',
        gray_base: '#363636',
        gray_60: '#2d2d2d',
        gray_70: '#242424',
        gray_80: '#1b1b1b',
        gray_90: '#121212',
        gray_100: '#0b0b0b',
        /* Indigo */
        indigo_10: '#d4d0e7',
        indigo_20: '#b7b1d6',
        indigo_30: '#938ac2',
        indigo_40: '#6f62ae',
        indigo_50: '#4b3b99',
        indigo_base: '#271485',
        indigo_60: '#21116f',
        indigo_70: '#1a0d59',
        indigo_80: '#140a43',
        indigo_90: '#0d072c',
        indigo_100: '#08041b',
        /* Lavender */
        lavender_10: '#f7f5fe',
        lavender_20: '#f2effe',
        lavender_30: '#ece7fd',
        lavender_40: '#e5dffc',
        lavender_50: '#dfd7fc',
        lavender_base: '#d8cffb',
        lavender_60: '#b4add1',
        lavender_70: '#908aa7',
        lavender_80: '#6c687e',
        lavender_90: '#484554',
        lavender_100: '#2b2932',

        gray50: '#F7F8FB',
        gray200: '#C3C9D1',
        gray300: '#A1A1A1',
        red400: '#DD503F',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
export default config;
