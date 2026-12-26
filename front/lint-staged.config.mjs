const frontDir = import.meta.dirname;

export default {
  '*.{ts,tsx}': [
    `pnpm --dir ${frontDir} exec eslint --fix`,
    `pnpm --dir ${frontDir} exec prettier --write`,
  ],
  '*.css': `pnpm --dir ${frontDir} exec prettier --write`,
};
