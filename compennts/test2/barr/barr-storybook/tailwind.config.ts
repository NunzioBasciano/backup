import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './stories/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bgColor: 'var(--bg)',
        textColor: 'var(--text)',
        lightTextColor: 'var(--textLight)',

        black: '#1A1A1A',
        'grey-800': '#080808',
        'grey-700': '#242424',
        'grey-500': '#666',
        'grey-300': '#B1B1B1',
        'grey-200': '#D9D9D9',
        'grey-100': '#F7F7F7',
      },
    },
  },
  plugins: [],
} satisfies Config;
