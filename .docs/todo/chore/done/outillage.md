# Chore - outillage

- **Issue** : [#20](https://github.com/GuillemotClement/Korrweb-Dashboard/issues/20)
- **État GitHub** : fermée (au merge de la PR #21), 0/5 étapes cochées alors que des sous-tâches restent ouvertes · synchronisé le 2026-12-04
- **Dépend de** : — (le typecheck de l'API dans le pre-commit attend [dev-au-vert.md](../01-dev-au-vert.md))
- **But** : bloquer en local (hooks) et en CI le code mal formaté, qui ne passe pas le lint ou le typecheck, ou qui casse les tests.

- Décidé (2026-12-03) : `package.json` racine (outillage uniquement) ; hooks limités au projet touché (`lint-staged`, une config par projet).
- Décidé (2026-12-03) : `pre-commit` : Prettier `--write`, lint, `typecheck`. `pre-push` : tests unitaires. `commit-msg` : `commitlint` (conventionnel, scopes libres).
- Décidé (2026-12-03) : linter front `angular-eslint`.
- Décidé (2026-12-03) : `api/` et `frontend/` restent des projets pnpm indépendants (pas de workspace racine). Commandes lint-staged lancées via `pnpm --dir ${import.meta.dirname} exec` (avec une seule config, lint-staged exécute depuis la racine → ENOENT sinon).
- Décidé (2026-12-03) : typecheck front avec `ngc -p tsconfig.app.json --noEmit` (~2 s, vérifie aussi les templates, ce que `tsc` seul ne fait pas).
- Décidé (2026-12-04) : `pre-push` installé alors que les tests de l'API sont rouges ; en attendant [dev-au-vert.md](../01-dev-au-vert.md), push avec `git push --no-verify` (documenté dans le README, à retirer une fois `dev` au vert).

## Étapes

- [ ] 1. Réparer la CI front (prérequis)
- [ ] 2. Scripts communs aux deux projets
- [ ] 3. Hooks (racine)
- [ ] 4. Tests en CI
- [ ] 5. Documentation

## 1. Réparer la CI front (prérequis)

- [x] `frontend/.nvmrc` (même version que `api/`).
- [x] Scripts `format` / `format:check` (Prettier) ; passer une fois `format` sur l'existant (2 fichiers non formatés).
- [x] Linter : `ng add angular-eslint` → `eslint.config.js` + script `lint` ; corriger l'existant.
- [x] Aligner la version de pnpm (`packageManager`) entre racine, `api/` et `frontend/` (front en 12.23.0, les autres en 12.26.0).

## 2. Scripts communs aux deux projets

- [x] API : script `typecheck` (`tsc --noEmit`) dans `package.json` (aujourd'hui `test:type`).
- [x] Front : script `typecheck` (`ngc -p tsconfig.app.json --noEmit`).
- [x] Front : script `test:ci` (ou `test` adapté) : `ng test --watch=false`, sinon un hook ou la CI ne rend jamais la main.

## 3. Hooks (racine)

- [x] Husky installé à la racine du dépôt (là où est `.git`), dans le `package.json` racine d'outillage, avec son propre lockfile.
- [x] `package.json` racine (`pnpm init`, `pnpm add -D husky lint-staged`, `pnpm exec husky init`).
- [x] `.husky/pre-commit` → `pnpm exec lint-staged`.
- [x] `api/lint-staged.config.mjs` : oxlint `--type-aware --fix`, Prettier `--write`.
- [ ] Réactiver `tsc --noEmit` dans le pre-commit de l'API une fois `dev` au vert.
- [x] Supprimer `frontend/.lintstagedrc.json` vide tant que le front n'a pas de linter.
- [x] `frontend/lint-staged.config.mjs` : ESLint `--fix` + Prettier `--write` + `ngc` sur `*.{ts,html}`, Prettier seul sur `*.css`.
- [x] Vérifier avec un commit de test (fichier mal formaté + promesse non attendue → commit bloqué ; `{{ user.nmae }}` → bloqué par `ngc`).
- [x] `pre-push` : tests unitaires des projets modifiés par les commits poussés.
- [x] `commit-msg` : `commitlint` (`@commitlint/cli`, `@commitlint/config-conventional`, `commitlint.config.js`, scopes libres).
- [x] Nettoyer le `package.json` racine : nom en minuscules, retirer `version`, `main`, `keywords`, `license`.

## 4. Tests en CI

- [x] `ci_backend.yml` : réactiver l'étape `Test` (commentée aujourd'hui), ajouter `typecheck`.
- [x] `ci_frontend.yml` : ajouter `typecheck` et `test` (`--watch=false`).

## 5. Documentation

- [x] README : documenter `pnpm install` à la racine (sinon les hooks ne s'installent pas) ; tableau « quel hook vérifie quoi ».
- [x] Compléter le README quand `pre-push` et `commit-msg` seront en place.
- [x] README : documenter le contournement temporaire (`git push --no-verify`) tant que `dev` n'est pas au vert.
- [x] `.docs/workflow-tdd.md` section 7 : remplacer « Option : hook `pre-commit` » par le fonctionnement réel (`pre-commit`, `pre-push`, `commit-msg`).
