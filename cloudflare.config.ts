import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'livingoodwellness',
    compatibilityDate: '2026-10-01',
    observability: { enabled: true },
  },
});
