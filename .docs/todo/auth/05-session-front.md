# Auth - session-front

Les cookies `httpOnly` sont illisibles par Angular : après un F5, `_user()` vaut `null` alors que la session est valide, et `loadUserFromToken()` cherche encore un JWT dans `localStorage` (reste de l'ancienne approche). Nest **décide** (401), Angular **orchestre** (refresh puis requête rejouée).

```
Angular                         Nest
   |  GET /auth/me (cookie auto)  |
   | ---------------------------> |  Guard : vérifie l'access_token
   |                              |  charge l'utilisateur en base
   |  200 { id, email, ... }      |
   | <--------------------------- |
   |  ou 401 → refresh → retry    |
```

- **Issue** : à créer (partie de [#6](https://github.com/GuillemotClement/Korrweb-Dashboard/issues/6)) · **Dépend de** : [refresh-api](02-refresh-api.md) (`POST /auth/refresh`, vraie route `/auth/me`), [logout-api](03-logout-api.md) · **Feature** : [Auth](README.md)

## Tâches

- [ ] 🟠 Appeler `/auth/me` au démarrage, avant que le router décide de l'accès au dashboard (`provideAppInitializer` ou guard de route).
- [ ] 🟠 Intercepteur (`frontend/src/app/core/auth/auth.interceptor.ts`) : `NO_REFRESH_URLS` exclut aujourd'hui `/auth/me` (route de refresh actuelle) ; une fois les routes séparées, exclure `/auth/refresh` et laisser `/auth/me` déclencher un refresh.
- [ ] 🟠 Refresh simultanés : 3 requêtes en 401 → 3 refresh en parallèle ; avec la rotation, le 2e et le 3e échouent. Partager **un seul** refresh en cours (Observable gardé dans le service, `shareReplay`).
- [ ] 🟡 Nettoyer : supprimer `loadUserFromToken()`, `getToken()`, `TOKEN_KEY`, `REFRESH_TOKEN`, les `console.log`.

## Tests

### Vérification manuelle

- [ ] Supprimer le cookie `access_token` puis appeler une route protégée : 401 → refresh 200 → requête rejouée 200.
- [ ] Supprimer aussi `refresh_token` : 401 → refresh 401 → logout, redirection login, aucune boucle.
- [ ] Mauvais mot de passe : 401 affiché, **aucun** appel au refresh.
- [ ] 3 requêtes simultanées avec access token expiré : **un seul** refresh.
- [ ] F5 sur le dashboard avec une session valide : l'utilisateur reste connecté.

## Réalisé

- [x] Intercepteur Angular : `withCredentials` limité à l'API, exclusion des routes d'auth, `switchMap` pour rejouer la requête, `logout()` abonné en cas d'échec.
- [x] `logout()` front utilise `finalize` (utilisateur vidé même en cas d'erreur).
