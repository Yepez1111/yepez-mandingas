import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        yepez: {
          50: '#fff7ed',
          100: '#ffedd5',
          500: '#D85A30',
          600: '#c04828',
          700: '#9a3b20',
        },
        whatsapp: '#25D366',
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
