import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Override at build time: PUBLIC_SITE_URL=https://your-domain.com npm run build
const site = process.env.PUBLIC_SITE_URL || 'https://chandra-pratap-singh.github.io';

export default defineConfig({
  site,
  integrations: [react(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
