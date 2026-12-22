import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://arturofn.github.io',
  base: '/ecodany',
  vite: {
    plugins: [tailwindcss()],
  },
});
