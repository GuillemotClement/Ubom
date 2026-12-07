# Auth - securite-api

Durcir l'API avant la mise en production : contraintes en base, secrets, en-têtes, proxy, throttler, logs. L'app est exposée sur Internet, même avec un seul utilisateur : ces points restent obligatoires pour [usage-perso-api](08-usage-perso-api.md).

- **Issue** : [#6](https://github.com/GuillemotClement/Korrweb-Dashboard/issues/6) · **Dépend de** : [signIn-api](01-signIn-api.md) à [register-api](04-register-api.md) · **Feature** : [Auth](README.md)

## Tâches

### Base de données

- [ ] 🟠 Clé étrangère manquante sur `user_session.user_id` (`integer('user_id').notNull()`, sans `.references()`) : la base accepte une session vers un utilisateur inexistant, et supprimer un utilisateur laisse ses sessions orphelines. Ajouter `.references(() => usersTable.id, { onDelete: 'cascade' })`, générer et relire la migration (`drizzle-kit generate`).
- [ ] 🟠 Index **unique** sur `hashed_token` (aujourd'hui deux sessions peuvent avoir le même hash, et `findByHashedToken` fait un `limit(1)`).
- [ ] 🟠 Une seule session par utilisateur : `createRefreshToken` fait `deleteByUserId` (le téléphone déconnecte le PC). Choix voulu ?
- [ ] 🟠 Révocation globale : comment invalider toutes les sessions d'un utilisateur (ex. changement de mot de passe) ?
- [ ] 🟡 Purge périodique des sessions expirées (`@nestjs/schedule` ou cron SQL).

### Production

- [ ] 🟠 En-têtes de sécurité : activer `app.useSecurityHeaders()` (Nest 12) dans `main.ts` après avoir lu les options.
- [ ] 🟠 CSRF : `SameSite=Lax` + CORS strict couvrent l'essentiel. Lire `app.enableCsrfProtection()` (Nest 12) et décider ; justifier.
- [ ] 🟠 Reverse proxy : configurer `app.set('trust proxy', …)`, sinon le throttler voit l'IP du proxy et tous les clients partagent la même limite.
- [ ] 🟠 Throttler aussi sur la route de refresh ; stockage partagé (Redis) si plusieurs instances.
- [ ] 🟠 Secrets : `cookieParser` reçoit `JWT_SECRET` alors que `COOKIE_SECRET` est inutilisé. Un secret = un usage. Les cookies sont-ils signés ? Sinon, `COOKIE_SECRET` est-il utile ?
- [ ] 🟠 HTTPS obligatoire (les cookies `secure` ne partent pas en HTTP, sauf `localhost`).

### Logger

- [ ] 🟠 Choisir et justifier le niveau de chaque log (`warn` tentative refusée, `log` succès, `error` vraie panne). `'Start refresh'` en `log` à chaque requête : plutôt `debug` ? (`'Start signIn'` : voir [signIn-api](01-signIn-api.md).)
- [ ] 🟠 Ajouter le `userId` aux logs de refresh quand il est connu (expiré, utilisateur introuvable, rotation échouée, succès).
- [ ] 🟠 Ne jamais logger : token brut, hash, mot de passe, cookie. Préférer `userId`, `sessionId`, un motif court.
- [ ] 🟠 Cas « token introuvable » (pas de `userId`) : que logger d'utile sans fuite ?
- [ ] 🟠 `main.ts` : logs JSON en production (`new ConsoleLogger({ json: true })`) et niveaux selon `NODE_ENV`.
- [ ] 🟡 (Plus tard) Comparer avec `nestjs-pino` : logs HTTP, identifiant de requête, `redact`.

## Tests

### Intégration – `TokenRepository` (`token.repository.int-spec.ts`)

Écrire ces tests **avant** la migration : ils doivent échouer aujourd'hui.

- [ ] ⚠️ Index unique : insérer deux fois le même `hashed_token` → erreur `23505`.
- [ ] ⚠️ Clé étrangère : session avec un `user_id` inconnu → violation `23503`.
- [ ] ⚠️ Clé étrangère : supprimer un utilisateur → ses sessions sont supprimées (cascade). Les tests existants devront alors créer un vrai utilisateur avant leurs sessions.

### Unitaire – Logger (`auth.service.spec.ts`)

- [ ] ✅ Refresh expiré → `warn` appelé avec le `userId` (`vi.spyOn(Logger.prototype, 'warn')`).
- [ ] ⚠️ Aucun appel au logger (tous niveaux) ne contient le token brut ni son hash.

### E2E (`test/auth.e2e-spec.ts`)

- [ ] ⚠️ Route protégée sans cookie / avec un JWT expiré / mal signé → 401 (géré par `passport-jwt`).
- [ ] ⚠️ En-têtes de sécurité présents (`Strict-Transport-Security`, `X-Content-Type-Options`, `Content-Security-Policy`) une fois `useSecurityHeaders()` activé.
- [ ] ⚠️ CORS : requête depuis une origine non autorisée → pas d'en-tête `Access-Control-Allow-Origin`.

## Réalisé

- [x] Auth par cookie via Passport : `JwtAuthGuard` global + `@Public()`, `JwtStrategy` lit `request.cookies.access_token` avec `JWT_SECRET`.
- [x] Lecture des cookies (`cookie-parser`) et CORS `credentials: true`.
- [x] Throttling sur login et register.
- [x] Logger : `private readonly logger = new Logger(AuthService.name)` à la place des `// TODO: add logger`.
- [x] Import parasite `unsignedBigintStringModeSchema` supprimé de `auth.service.ts` ; code commenté retiré de `auth.constants.ts`.
- [x] Base de test E2E et intégration : Testcontainers (`test/setup/global-setup.ts`, migrations appliquées, URL transmise par `provide()`), `env.setup.ts`, `TRUNCATE … RESTART IDENTITY CASCADE` dans `beforeEach`, stockage du throttler vidé, `src/configure-app.ts` partagé avec `main.ts`, helper `getCookies`, `test/auth.e2e-spec.ts`, suites lancées en CI (`ci_backend.yml`) ; script `typecheck`.
