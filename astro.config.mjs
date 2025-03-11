import { defineConfig } from 'astro/config';
import react from "@astrojs/react";

import node from "@astrojs/node";

// https://astro.build/config
export default defineConfig({
  output: 'hybrid',
  integrations: [react()],
  page: {
    '/salon/:id': {
      content: './src/pages/salon/[id].astro'
    }
  },
  adapter: node({
    mode: "standalone"
  })
});