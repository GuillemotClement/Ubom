# Auth - usage-perso-api

Aujourd'hui n'importe qui peut créer un compte sur l'instance. Fermer l'inscription publique et créer l'unique utilisateur par un script, en réutilisant la logique métier existante (aucun hachage dupliqué). Les 🔴 de [securite-api](06-securite-api.md) restent obligatoires.

- **Issue** : [#7](https://github.com/GuillemotClement/Korrweb-Dashboard/issues/7) · **Dépend de** : [register-api](04-register-api.md) (bloque [emailer #12](../emailer/README.md)) · **Feature** : [Auth](README.md)

## Tâches

### Fermer l'inscription

- [ ] 🔴 Choisir et justifier comment fermer l'inscription. Options : variable d'env `REGISTRATION_ENABLED=false`, compte créé par un script de seed, ou inscription sur invitation.
- [ ] 🔴 Bloquer l'inscription : supprimer la route `register` (ou garde selon `REGISTRATION_ENABLED`, validée par Zod) **et** la page/route Angular. Le front seul ne protège rien.

### Script de création d'utilisateur

- [ ] 🔴 `api/src/scripts/create-user.ts` avec `NestFactory.createApplicationContext(AppModule)` (pas de serveur HTTP, mais toute l'injection de dépendances).
- [ ] 🔴 Extraire la création (vérif. unicité + hachage bcrypt avec `BCRYPT_ROUNDS`) de `AuthService.signUp` vers une méthode réutilisable, appelée **à la fois** par le script et par `signUp`.
- [ ] 🔴 Identifiants lus depuis l'env (`SEED_USER_EMAIL`, `SEED_USER_PASSWORD`…) ou un prompt interactif (`node:readline/promises`) : **jamais** en argument de ligne de commande (historique shell, `ps`).
- [ ] 🔴 Valider l'entrée avec `SignUpDto` (`plainToInstance` + `validate`) : mêmes règles que l'API.
- [ ] 🔴 Idempotent : si l'email existe déjà, message clair et code de sortie ≠ 0, aucune modification.
- [ ] 🔴 `app.close()` dans un `finally` (sinon la connexion PostgreSQL garde le process ouvert) ; `process.exitCode` selon le résultat.
- [ ] 🔴 Script npm `user:create` → `node dist/scripts/create-user.js` (après `pnpm build`).

### Normalisation de l'email

- [ ] 🟠 `isEmailTaken` fait seulement `trim()`, alors que la recherche au login fait `trim().toLowerCase()`, et `create` n'applique aucune normalisation (voir aussi [register-api](04-register-api.md)).

## Tests

- [ ] ✅ Création OK → mot de passe haché en base.
- [ ] ⚠️ Email déjà existant → refus sans modification.
- [ ] ⚠️ Entrée invalide → refus.
- [ ] ⚠️ E2E `POST /api/auth/register` → 404 (ou 403).

## Réalisé

—
