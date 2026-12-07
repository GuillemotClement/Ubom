const apiDir = import.meta.dirname;

export default {
  '*.ts': [
    `pnpm --dir ${apiDir} exec oxlint --type-aware --fix`,
    `pnpm --dir ${apiDir} exec prettier --write`,
    () => `pnpm --dir ${apiDir} exec tsc --noEmit`,
  ],
};
