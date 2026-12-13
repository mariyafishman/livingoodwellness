import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'livingoodwellness',
    compatibilityDate: '2026-12-10',
    observability: { enabled: true },
  },
});
