// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from "@tailwindcss/vite";

import icon from 'astro-icon';

import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  site: 'https://arauzkj.dev',

  // Sitemap is served dynamically by src/pages/sitemap.xml.ts so published posts are included.
  integrations: [icon()],

  output: 'server',

  vite: {
    plugins: [tailwindcss()],
  },

  adapter: vercel()
});