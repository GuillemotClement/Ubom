const frontDir = import.meta.dirname;
const run = (cmd) => `pnpm --dir ${frontDir} exec ${cmd}`;

export default {
  '*.{ts,html}': [
    run('eslint --fix'),
    run('prettier --write'),
    () => run('ngc -p tsconfig.app.json --noEmit'),
  ],
  '*.css': run('prettier --write'),
};
