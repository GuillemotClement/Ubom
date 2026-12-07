# Auth - signIn-api

Fiabiliser `POST /api/auth/login` et le tester entièrement, de l'E2E au repository : `SignInDto` → `AuthController.signIn` → `AuthService.signIn` → `UsersService` / `UsersRepository` → `TokenService` / `TokenRepository`, puis `JwtStrategy` qui lit le token émis.

- **Issue** : à créer · **Dépend de** : — · **Feature** : [Auth](README.md)

## Tâches

- [ ] Vérification manuelle : login depuis le front, décoder le cookie `access_token` sur jwt.io (`sub` = id, pas de hash ; `exp - iat = 900`).
- [ ] PR vers `dev`.

## Tests

— (tout est réalisé ; ce qui n'a volontairement pas d'E2E est listé dans [Conventions de test](README.md#couvert-à-un-autre-niveau-pas-de2e-dédié))

## Ordre d'implémentation (TDD outside-in)

| #   | Couche                     | État | Fichier de test                                                | Reste à faire                                   |
| --- | -------------------------- | ---- | -------------------------------------------------------------- | ----------------------------------------------- |
| 0   | E2E (boucle externe)       | ✅   | `test/auth.e2e-spec.ts`                                        | —                                               |
| 1   | Controller                 | ✅   | `auth.controller.spec.ts`                                      | —                                               |
| 2   | Service métier             | 🚧   | `auth.service.spec.ts`                                         | Décision du logger, `'Start signIn'` en `debug` |
| 3   | Service technique          | ✅   | `token.service.spec.ts`                                        | —                                               |
| 4   | Lecture du token           | ✅   | `jwt.strategy.spec.ts`, `jwt-auth.guard.spec.ts`               | —                                               |
| 5   | Validation d'entrée        | ✅   | `sign-in.dto.spec.ts`                                          | —                                               |
| 6   | Repositories (intégration) | ✅   | `users.repository.int-spec.ts`, `token.repository.int-spec.ts` | —                                               |
| 7   | Refactor transverse        | 🚧   | — (tous les tests verts servent de filet)                      | Types de retour de `createRefreshToken`         |
| 8   | Vérification finale        | 🚧   | —                                                              | Couverture, jwt.io, PR                          |

## Réalisé

### Code

- [x] 🔴 JWT : `generateAccessToken(user.id)` dans `signIn`, `signUp` et `refresh` (le `sub` contenait l'objet `User`, hash compris) ; test rouge d'abord (`e56dcaf`, `d202245`).
- [x] 🔴 Anti-énumération : `bcrypt.compare` toujours exécuté (hash réel ou `AUTH_CONSTANTS.DUMMY_HASH`), puis `!user || !isValid` → `UnauthorizedException` (`e56dcaf`).
- [x] Coût bcrypt partagé : `AUTH_CONSTANTS.BCRYPT_ROUNDS = 12`, aligné sur `DUMMY_HASH` (≈ 140 ms par `compare`) (`e56dcaf`).
- [x] Logger : message copié-collé `'Refresh failed: user not found'` retiré de `signIn` (`d202245`).
- [x] Projection écrite une seule fois : `UserResponseDto.from()` dans `signIn`, `signUp` et `refresh` (`d202245`).
- [x] `JwtStrategy` : extracteur sorti en fonction exportée `extractAccessToken`, `request.cookies?.access_token ?? null` (`d202245`).
- [x] `TokenService` : code commenté `generateTokens` et import `User` inutilisé supprimés (`d202245`, `84efa12`).
- [x] `maxAge` des cookies en **secondes** (`_TTL_SECONDS`) : `setCookie` de Nest 12 attend des secondes, contrairement à `res.cookie()` d'Express ; régression de `69eb212` corrigée (`d202245`).
- [x] `SignInDto` : `@MaxLength(AUTH_CONSTANTS.EMAIL_MAX_LENGTH)` (100) (`de380d4`).
- [x] Configuration des relations Drizzle retirée : `database/database.ts` (`DrizzleDB = NodePgDatabase`), `relations.ts` et `schema/index.ts` supprimés ; `drizzle-kit generate` → aucune migration (`05f1d77`).
- [x] 🟡 `createRefreshToken` en transaction : `TokenRepository.createRefreshToken` fait `delete` + `insert` dans `db.transaction` (un échec de l'insert conserve l'ancienne session) ; `TokenService` n'orchestre plus `deleteByUserId` / `create` (non commité).
- [x] `typecheck` 0 erreur, `lint` 0 erreur et 0 warning, unitaires, intégration et E2E au vert (relevé le 2026-12-05).

### Tests

- [x] Unitaire `AuthService.signIn` : identifiants valides (`toStrictEqual` exact sur `user`, sans `password` ni `createdAt`), token **brut** passé à `createRefreshToken`, email transmis tel quel ; mauvais mot de passe → 401 sans token ; email inconnu → même message, `compare` appelé avec `DUMMY_HASH` ; panne de base → l'erreur remonte (`e56dcaf`).
- [x] Unitaire `auth.constants.spec.ts` : coût de `DUMMY_HASH` (`getRounds`) = `BCRYPT_ROUNDS` (`e56dcaf`).
- [x] Unitaire `TokenService` : mock `{ httpAdapter }` ; `createRefreshToken` (hash envoyé, `deleteByUserId` avant `create`, erreurs propagées) ; `generateExpiredDateForRefreshToken` (fake timers) ; `sendTokens` (deux cookies, drapeaux, `maxAge` 900 et 2 592 000 s, `path`) (`69eb212`, `d202245`).
- [x] Unitaire `TokenService.createRefreshToken` après passage en transaction : mock réduit à `createRefreshToken`, hash envoyé (jamais le brut), erreur du repository propagée, `null` → `InternalServerErrorException` (non commité).
- [x] Intégration `TokenRepository.createRefreshToken` : création sans session, remplacement de la session existante, sessions des autres users intactes, rollback si l'insert échoue (`hashed_token` NOT NULL) → ancienne session conservée (non commité).
- [x] Unitaire `JwtStrategy` : `validate({ sub: 42 })`, `extractAccessToken` (cookie présent, absent, pas de `cookies`) ; mock `ConfigService<Env, true>` typé (`d202245`).
- [x] Unitaire guard : route non publique → décision de Passport renvoyée ; `@Public()` sur méthode et sur classe (`d202245`).
- [x] Unitaire `SignInDto` : payload valide, normalisation, email invalide, mot de passe vide ou > 128, email de 100 caractères accepté / 101 refusé, mot de passe absent (`de380d4`).
- [x] Unitaire `AuthController.signIn` : délégation, aucun token dans le body, erreur propagée sans `sendTokens` (`e56dcaf`).
- [x] Intégration `UsersRepository` : `create`, doublon `23505`, inserts concurrents, `findOneByEmail` sans `password`, sensibilité à la casse, `findOneByEmailWithPassword` (hash exact, email inconnu), `findOneById` (inconnu, existant) ; `Pool` passé à Drizzle (`84efa12`, `05f1d77`).
- [x] Intégration `TokenRepository` : `create` (valeurs générées, relecture strictement égale) ; `deleteByUserId` (toutes les sessions de l'utilisateur, aucune d'un autre ; vérifié en introduisant le bug `where id = userId`) (non commité).
- [x] E2E login : 200 + deux cookies, même utilisateur qu'à l'inscription, 401 sans cookie sur mauvais mot de passe, 429 au 6e essai, même body pour email inconnu et mauvais mot de passe, cookie `access_token` → route protégée (`e01a434`).

- [x] 🔴 Logger : `signIn` émet deux `warn` distincts (`'user not found'`, `'password is invalid'`), sans l'email. Garder deux messages ou un seul générique ? Écrire la décision dans le [README](README.md).
- [x] 🔴 `'Start signIn'` en `log` à chaque requête : passer en `debug` ?
- [x] 🟠 Supprimer `SafeUser`, `AuthReturn` et `RefreshReturn` (`auth.service.ts` lignes 18 à 35) : `UserResponseDto` suffit, et `AuthReturn` / `RefreshReturn` ont la même forme.
- [x] 🟡 Typo `findOneyByEmailWithPassword` (`UsersService`, `AuthService`) → `findOneByEmailWithPassword`, et le mock de `auth.service.spec.ts`.
- [x] 🟡 Signatures des repositories : `findOneByEmailWithPassword` et `findOneById` renvoient `Promise<User | undefined>` (aujourd'hui `Promise<User>` mentent ; `UsersService` dit déjà `| undefined`).
- [x] 🟡 Controller : `@Res({ passthrough: true }) res: unknown` → typer avec l'adapter (`Response` d'Express) ? Justifier.
- [x] 🟡 `createRefreshToken` : le repository est typé `Promise<UserSessionSelect | null>` mais ne renvoie jamais `null` explicitement, et le service renvoie `UserSessionInsert` au lieu de `UserSessionSelect`. Garder la branche `if (!result)` → 500, ou corriger les types ?
- [x] 🟡 `cookieParser` reçoit `JWT_SECRET` (`configure-app.ts` ligne 22) alors que `COOKIE_SECRET` existe : un secret = un usage (voir aussi [securite-api](06-securite-api.md)).
- [x] `pnpm test:cov` : le chemin `signIn` est entièrement couvert, mais la commande sort en erreur sur le seuil global (≈ 43 %, à cause de `signUp` / `refresh` / `logout`). Décider pour la PR : seuil global accepté en rouge jusqu'aux autres sous-tâches, ou seuil par fichier ?
