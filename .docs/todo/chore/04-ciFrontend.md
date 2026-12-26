# Chore - ciFrontend

Le workflow utilise encore des chemins `frontend/`, mais le dossier est `front/`. Il appelle aussi des scripts et des outils absents. Le typecheck et le lint échouent.

- **Issue** : [#26](https://github.com/GuillemotClement/Ubom/issues/26) · **Dépend de** : — · **Feature** : [Chore](README.md)

## Tâches

### Corriger les chemins et la configuration

- [x] `ci_frontend.yml` : remplacer les `frontend` restants (`working-directory`, `package_json_file`, `node-version`, `cache-dependency-path`) ; seul le filtre `paths` est corrigé
- [x] `ci_frontend.yml` : lire `front/.nvmrc` avec `node-version-file` au lieu de `node-version`
- [x] `.husky/pre-push` : remplacer `frontend` par `front`, sinon les tests du front ne se lancent jamais avant un push
- [x] `tsconfig.node.json` : ajouter `vitest.config.ts` à `include`, sinon ses types ne sont pas vérifiés

### Installer les outils manquants

- [x] `.prettierignore` : ajouter `dist` et `pnpm-lock.yaml`
- [x] `@testing-library/user-event` : simuler les clics et la saisie
- [x] `msw` : simuler l'API, avec `src/test/server.ts` et son démarrage dans `src/test/setup.ts`
- [x] `vitest.config.ts` : définir `VITE_BACKEND_URL` dans `test.env`
- [x] 🟡 `front/lint-staged.config.mjs` : lancer ESLint et Prettier sur les fichiers du front au commit, comme pour l'API
- [ ] 🟡 Couverture de tests (facultatif, la CI ne l'utilise pas) :
- [x] installer `@vitest/coverage-v8` et ajouter le script `test:cov`
- [x] `vitest.config.ts` : compléter `coverage` avec `include` (tout `src`) et `exclude` (shadcn, tests, `main.tsx`)
- [x] ignorer le dossier `coverage` dans `front/.gitignore` et dans `eslint.config.js`
- [ ] fixer des seuils (`thresholds`) plus tard, quand les pages principales auront des tests

### Ajouter les scripts manquants

- [x] `format` et `format:check` : couvrir aussi les `.tsx` et retirer `test/**/*.ts`, dossier absent du front qui fait échouer la commande
- [x] Reformater tout le front dans un commit séparé
- [x] `typecheck` : `tsc -b` (`tsc --noEmit` seul ne vérifie rien, car `tsconfig.json` a `files: []`)
- [x] `test` : passer à `vitest run`, et ajouter `test:watch` pour le TDD, comme dans l'API

### Corriger le typecheck (4 erreurs)

- [x] `FormHub.tsx` : import de `../hub.model`, qui n'existe pas
- [x] `StatusCell.tsx` : type de `variant`
- [x] `HubDetailPage.tsx` : `id` peut être `undefined`
- [x] `DialogInvitationKey.tsx` : `errors` n'est pas utilisé

### Corriger le lint (8 erreurs)

- [x] `eslint.config.js` : mettre l'exception shadcn dans un bloc séparé ; la clé `files` en double limite le lint à `components/ui`, donc `pnpm lint` passe à tort
- [x] `StatusCell.tsx` : valeur initiale de `variant` inutile
- [x] `HubEditPage.tsx` et `DisplayEmptyList.tsx` : type `{}` et paramètre vide à retirer
- [x] `DialogInvitationKey.tsx` : `errors` (même correction que pour le typecheck)

## Tests

- [ ] ✅ `FormHub` : un formulaire valide envoie la requête de création
- [ ] ⚠️ `FormHub` : un champ vide affiche une erreur et n'envoie aucune requête

## Réalisé

- [x] Vitest, jsdom, Testing Library (`react`, `dom`) et script `test` (`bb62786`)
- [x] jest-dom, alias `@` et `cleanup` après chaque test (`bb62786`)
- [x] `ci_frontend.yml` : filtre `paths` sur `front/**` (non commité)
- [x] `front/.nvmrc` ajouté, Node 26 comme l'API (non commité)
- [x] `packageManager` déclaré dans `front/package.json` (non commité)
- [x] Prettier installé, avec les mêmes règles que l'API (`singleQuote`, `trailingComma: all`) (non commité)
