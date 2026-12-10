import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://mydietarysolutions.com',
  integrations: [sitemap({ filter: (page) => !page.includes('/og') && !page.includes('/404') })],
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
