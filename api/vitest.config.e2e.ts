import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    // une vraie base PostgreSQL (Testcontainers), migrations appliquées
    globalSetup: ['./test/setup/global-setup.ts'],
    setupFiles: ['./test/setup/env.setup.ts'],
    fileParallelism: false,
    hookTimeout: 60_000,
  },
});
