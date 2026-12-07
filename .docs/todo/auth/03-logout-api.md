# Auth - logout-api

Aujourd'hui, `POST /auth/logout` répond 401 sans cookie refresh et n'efface alors pas les cookies. Le logout doit **toujours** réussir (cookies effacés + 200), ce qui supprime aussi tout risque de boucle côté front.

- **Issue** : à créer (partie de [#6](https://github.com/GuillemotClement/Korrweb-Dashboard/issues/6)) · **Dépend de** : [signIn-api](01-signIn-api.md) · **Feature** : [Auth](README.md)

## Tâches

- [ ] 🔴 Logout toujours en succès : cookie refresh absent ou inconnu → 200 et cookies effacés quand même. Premier exercice du workflow double boucle : « logout sans cookie → 200 et cookies effacés » (E2E rouge d'abord).
- [ ] 🟡 `clearCookie('access_token')` doit passer `AUTH_CONSTANTS.ACCESS_TOKEN_PATH` (sinon le cookie n'est pas effacé) ; options partagées avec `setCookie` (voir [conception-api](07-conception-api.md)).
- [ ] Vérification manuelle : après logout, les deux cookies disparaissent et la session est supprimée en base.

## Tests

### Unitaire – `AuthController` (`auth.controller.spec.ts`)

- [ ] ✅ `logout` avec cookie → session supprimée, les deux cookies effacés avec leur `path`.
- [ ] ⚠️ `logout` sans cookie → **200** et cookies effacés quand même.

### E2E (`test/auth.e2e-spec.ts`)

- [ ] ✅ `POST /api/auth/logout` → 200, cookies expirés, session absente en base, refresh suivant → 401.
- [ ] ⚠️ `POST /api/auth/logout` sans cookie → 200.

## Réalisé

—
