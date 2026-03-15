import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', '../../packages/ui/src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          sand: '#F3E9D2',
          terracotta: '#C86B3C',
          deep: '#1A1E2E',
          accent: '#1E9B8A'
        }
      }
    }
  },
  plugins: []
};

export default config;
