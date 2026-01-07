import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://example.com',
  base: '/',
  output: 'static',
  integrations: [],

  markdown: {
    syntaxHighlight: 'shiki',
    shikiTheme: 'github-light'
  },

  vite: {
    plugins: [tailwindcss()]
  }
});