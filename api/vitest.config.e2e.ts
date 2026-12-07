import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    globalSetup: ['./test/setup/global-setup.ts'],
    setupFiles: ['./test/setup/env.setup.ts'],
    fileParallelism: false, // une seule base : les fichiers ne doivent pas se marcher dessus
    hookTimeout: 60_000, // le 1er pull de l'image Docker peut être long
  },
});
