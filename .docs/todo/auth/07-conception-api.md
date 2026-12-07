# Auth - conception-api

`TokenService` dépend de `HttpAdapterHost` : la gestion des cookies (transport HTTP) n'a pas sa place dans le service de tokens. Séparer **émission des tokens** (métier) et **transport** (cookies), décidé le 2026-12-02, et régler les petites dettes de conception au passage.

- **Issue** : à créer (partie de [#6](https://github.com/GuillemotClement/Korrweb-Dashboard/issues/6)) · **Dépend de** : [refresh-api](02-refresh-api.md), [logout-api](03-logout-api.md), [register-api](04-register-api.md) · **Feature** : [Auth](README.md)

## Tâches

### Émission / transport

- [ ] 🟡 `TokenService.issueTokens(userId)` : génère l'access token et le refresh token, hache et enregistre le refresh, renvoie les tokens bruts. Aucune dépendance HTTP.
- [ ] 🟡 `AuthService.signIn` / `signUp` / `refresh` appellent `issueTokens` (fin des 3 appels dupliqués, fin du hash fait par l'appelant).
- [ ] 🟡 Classe dédiée côté HTTP (ex. `AuthCookieService` dans le module auth) : `setAuthCookies(res, tokens)` et `clearAuthCookies(res)`, avec **une seule** source d'options (path, maxAge, flags).
- [ ] 🟡 Retirer `sendTokens` / `sendAccessToken` / `sendRefreshToken` et `HttpAdapterHost` de `TokenService`.

### Dettes

- [ ] 🟡 Supprimer `TokenService.destroyRefreshToken` : jamais appelée (et plante si `token` vaut `null`).
- [ ] 🟡 `expiresIn` défini deux fois (`signOptions` dans `auth.module.ts` et `signAsync` dans `token.service.ts`) : n'en garder qu'un.
- [ ] 🟡 Préfixe `/api` écrit deux fois (`main.ts` et `REFRESH_TOKEN_PATH`) : que se passe-t-il le jour où il devient `/api/v1` ?
- [ ] 🟡 `ACCESS_TOKEN_PATH: '/'` : justifier ce choix plutôt que `'/api'`.

## Tests

### Unitaire

- [ ] ✅ `TokenService.issueTokens` testable sans `res` : renvoie `{ accessToken, refreshToken }` (valeur de `signAsync`, 128 caractères hexadécimaux), enregistre le **hash**.
- [ ] ⚠️ `signAsync` rejette → `issueTokens` rejette avec la même erreur, aucune session enregistrée.
- [ ] ✅ `AuthCookieService` : options identiques entre `set` et `clear` (path notamment).
- [ ] ✅ Controller : appelle `setAuthCookies` avec les tokens du service.

## Réalisé

—
