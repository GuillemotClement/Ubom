# Auth - refresh-api

Le refresh vit aujourd'hui sur `GET /auth/me` : une route qui modifie la base et pose des cookies doit être un `POST /auth/refresh` (un `GET` part avec les cookies `SameSite=Lax` lors d'une navigation cross-site). La passer en `POST` libère `/auth/me` pour son vrai rôle : « à qui appartient ce cookie ? ».

- **Issue** : à créer (partie de [#6](https://github.com/GuillemotClement/Korrweb-Dashboard/issues/6)) · **Dépend de** : [signIn-api](01-signIn-api.md) · **Feature** : [Auth](README.md)

## Tâches

- [ ] 🔴 Passer le refresh sur `POST /auth/refresh`.
- [ ] 🟠 Controller : cookie absent → `BadRequestException` (400). L'intercepteur Angular ne réagit qu'au 401 : quel code est le plus juste pour « pas de session » ?
- [ ] 🟠 Noms des méthodes de suppression : `deleteRefreshTokenByHashedToken` (reçoit le token **brut**) et `deleteRefreshTokenByHashedTokenWithHashInside` (reçoit le **hash**) disent l'inverse de ce qu'elles font. Renommer selon ce que reçoit le paramètre (ex. `deleteByRawToken` / `deleteByHash`).
- [ ] 🟠 Déplacer le hachage du nouveau token dans `TokenService.rotateRefreshToken` (qui reçoit le token brut, comme `createRefreshToken`) : `AuthService` ne doit jamais manipuler de hash.
- [ ] 🟠 Renommer `isRotate` (ce n'est pas un booléen mais la session créée ou `null`).
- [ ] 🟠 Générer l'access token **avant** la rotation : s'il échoue après, le nouveau refresh token est en base mais jamais envoyé.
- [ ] 🟠 `maxAge` du cookie refresh fixé à 30 j alors que la session garde son `expiredAt` d'origine (expiration absolue). Aligner le `maxAge` sur l'expiration réelle ? Absolue ou glissante : justifier.
- [ ] 🟠 Borne d'expiration : `<` ou `<=` ? Que se passe-t-il à la milliseconde exacte ?
- [ ] 🟡 Réflexion : vérifier l'expiration en SQL (`where expiredAt > now()`) plutôt qu'en JS ? Un `UPDATE … WHERE hashed_token = old RETURNING` en une requête remplacerait-il la transaction ?

### `/auth/me` (route libérée)

- [ ] Vraie route protégée `GET /auth/me` : décorateur `@CurrentUser()` qui lit ce que le guard attache à la `request` ; l'utilisateur est chargé **en base** (pas depuis le payload du JWT : pense au rôle retiré pendant que le token reste valide 15 min) ; renvoyer un `UserResponseDto`.

## Tests

### Unitaire – `AuthService.refresh()` (`auth.service.spec.ts`)

- [ ] ✅ Token valide → `rotateRefreshToken` reçoit le **hash** du nouveau token (pas le brut) ; la réponse contient le token **brut** et un `accessToken`.
- [ ] ✅ `rotateRefreshToken` reçoit le `expiredAt` **d'origine** (expiration absolue).
- [ ] ✅ `user` renvoyé sans `password`.
- [ ] ⚠️ Token introuvable → `UnauthorizedException('failed refresh')`, aucune rotation.
- [ ] ⚠️ Token expiré → `UnauthorizedException`, session **supprimée par son hash** (vérifier l'argument exact : bug du double hachage), aucune rotation.
- [ ] ⚠️ Expiration à la milliseconde exacte → comportement conforme au choix `<` / `<=`.
- [ ] ⚠️ Utilisateur supprimé → `UnauthorizedException`, aucune rotation.
- [ ] ⚠️ `rotateRefreshToken` renvoie `null` → `UnauthorizedException` (pas 500).
- [ ] ⚠️ Tous les échecs renvoient le **même** message.
- [ ] ⚠️ `generateAccessToken` lève une erreur → aucune rotation effectuée (ordre des opérations).

### Unitaire – `TokenService` (`token.service.spec.ts`)

- [ ] ✅ `rotateRefreshToken` (une fois le hachage déplacé) : reçoit le token brut et transmet son **hash** au repository ; renvoie ce que renvoie le repository, `null` compris.
- [ ] ✅ `deleteRefreshToken…` (après renommage) : le repository reçoit exactement le bon hash (une seule fois haché).

### Unitaire – `AuthController` (`auth.controller.spec.ts`)

- [ ] ✅ `refresh` → pose les **deux** nouveaux cookies.
- [ ] ⚠️ `refresh` sans cookie → **401** (pas 400), service jamais appelé.

### Intégration – `TokenRepository` (`token.repository.int-spec.ts`)

- [ ] ✅ `create` puis `findByHashedToken` → retrouve la session.
- [ ] ✅ `rotateRefreshToken` → l'ancien hash est introuvable, le nouveau existe, `expiredAt` conservé.
- [ ] ⚠️ Deux rotations du même ancien token → la seconde renvoie `null`, une seule session en base.
- [ ] ⚠️ Deux rotations **simultanées** (`Promise.all`) → une seule réussit.
- [ ] ⚠️ Échec de l'insert dans la transaction (ex. violation de l'index unique) → l'ancien token est **toujours** en base (rollback).

### E2E (`test/auth.e2e-spec.ts`)

- [ ] ✅ `POST /api/auth/refresh` avec `refresh_token` → 200, **nouveaux** cookies, ancien refresh token rejeté ensuite (401).
- [ ] ✅ Deux refresh successifs avec le token reçu à chaque fois → 200 puis 200 (détecte un token stocké en clair).
- [ ] ⚠️ `GET /api/auth/refresh` → 404 (la route n'accepte que `POST`).
- [ ] ✅ `GET /api/auth/me` avec `access_token` → 200 et l'utilisateur ; sans cookie → 401.

## Réalisé

- [x] Session expirée jamais supprimée : `deleteRefreshTokenByHashedToken(token.hashedToken)` re-hachait un hash ; corrigé (suppression par hash).
- [x] `rotateRefreshToken` renvoie `null` (token déjà consommé : refresh concurrent ou rejeu) → 401 `'failed refresh'` au lieu de 500.
- [x] 401 propre si cookie absent côté service, vérification de `expiredAt` (type `Date`, condition dans le bon sens), messages d'erreur génériques.
- [x] Rotation du refresh token dans une transaction Drizzle (`tx`, `.returning()` sur le `delete`), nouveau token haché en base, cas `null` géré.
- [x] Le controller renvoie les nouveaux cookies après refresh.
