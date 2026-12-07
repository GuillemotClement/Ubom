import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['src/**/*.int-spec.ts'],
    globalSetup: ['./test/setup/global-setup.ts'], // le même conteneur que l'E2E
    fileParallelism: false,
    hookTimeout: 60_000,
  },
});
