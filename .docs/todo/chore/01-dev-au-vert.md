# Chore - dev-au-vert

`feat/auth` est mergée dans `dev` avec du rouge, volontairement, pour repartir de zéro (2026-12-03). **Aucune release `dev → main` tant que `typecheck`, `lint` et les 3 suites de tests ne passent pas sur `dev`.** Le `tsc --noEmit` du pre-commit de l'API reste désactivé d'ici là (voir [outillage](done/outillage.md)). Décidé (2026-12-03) : ces corrections sont reprises en TDD avec l'auth ([signIn-api](../auth/01-signIn-api.md)).

- **Issue** : à créer · **Dépend de** : — · **Feature** : [Chore](README.md)

## Tâches

- [ ] Branche `fix/dev-green` depuis `dev` : toujours utile ? Les corrections ont été faites sur `api-auth-login`, qui rendra `dev` vert à son merge.
- [ ] `typecheck` + `lint` + unitaires + intégration + E2E au vert **sur `dev`** → PR vers `dev`.
- [ ] Tests volontairement rouges → `it.todo`, réactivés chacun dans sa branche de correctif (s'il en reste).
- [ ] Réactiver `tsc --noEmit` dans le pre-commit de l'API (`api/lint-staged.config.mjs`).
- [ ] Ne plus pousser avec `--no-verify` : retirer l'avertissement « Contournement temporaire » de la section Hooks du README.
- [ ] 🟡 Regrouper les 3 configs Vitest en `test.projects` (`unit`, `int`, `e2e`) pour lancer `vitest --project unit` en watch pendant la boucle interne.

## Tests

Les suites existantes servent de critère : tout vert sur `dev`.

## Réalisé

- [x] 🔴 `generateAccessToken(user)` → `user.id` dans `auth.service.ts` + test de `token.service.spec.ts` (hash du mot de passe dans le JWT) (`69eb212`, `d202245`).
- [x] Types des tests : mock `ConfigService<Env, true>` dans `jwt.strategy.spec.ts` (`d202245`), pool `pg` créé à la main dans `users.repository.int-spec.ts` au lieu de `$client` (`84efa12`).
- [x] `describe('signUp()')` et `describe('refresh()')` vides dans `auth.service.spec.ts` → `it.todo` (`e56dcaf`).
