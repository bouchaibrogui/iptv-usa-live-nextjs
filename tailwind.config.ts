import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Live broadcast theme: crimson + black, orange accent.
        ink: '#0b0b0f',
        card: '#ffffff',
        card2: '#fff3f3',
        brand: { DEFAULT: '#c8102e', light: '#f43f5e', dark: '#8f0b20' },
        crimson: { DEFAULT: '#c8102e', light: '#e11d48', dark: '#8f0b20', deep: '#5c0714' },
        amber: { DEFAULT: '#ffa51f', dark: '#e08a00' },
      },
      fontFamily: {
        display: ['Oswald', 'Archivo', 'system-ui', 'sans-serif'],
        body: ['Public Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
