import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://souhila-azzouz.pages.dev',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
