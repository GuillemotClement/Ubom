# Auth

- **Issue parente** : [#6](https://github.com/GuillemotClement/Korrweb-Dashboard/issues/6) (sécurité) · [#7](https://github.com/GuillemotClement/Korrweb-Dashboard/issues/7) (usage perso)
- **Dépend de** : [chore/01-dev-au-vert.md](../chore/01-dev-au-vert.md)
- **But** : une authentification solide, valable pour n'importe quel déploiement (login, register, refresh, logout, session front), puis fermée pour un usage perso (un seul utilisateur créé par script).

Priorités : 🔴 bloquant · 🟠 important · 🟡 qualité.

## Sous-tâches

Ordre d'implémentation. Une sous-tâche = une issue = une PR vers `dev`. Terminée : son fichier part dans [done/](done/).

| #   | Sous-tâche                                  | Côté  | Issue    | État        | Dépend de |
| --- | ------------------------------------------- | ----- | -------- | ----------- | --------- |
| 1   | [signIn-api](01-signIn-api.md)                 | API   | à créer  | 🚧 En cours | —         |
| 2   | [refresh-api](02-refresh-api.md)               | API   | à créer  | 📋 À faire  | 1         |
| 3   | [logout-api](03-logout-api.md)                 | API   | à créer  | 📋 À faire  | 1         |
| 4   | [register-api](04-register-api.md)             | API   | à créer  | 📋 À faire  | 1         |
| 5   | [session-front](05-session-front.md)           | Front | à créer  | 📋 À faire  | 2, 3      |
| 6   | [securite-api](06-securite-api.md)             | API   | #6       | 📋 À faire  | 1 à 4     |
| 7   | [conception-api](07-conception-api.md)         | API   | à créer  | 📋 À faire  | 2, 3, 4   |
| 8   | [usage-perso-api](08-usage-perso-api.md)       | API   | #7       | 📋 À faire  | 4         |

États : 📋 À faire · 🚧 En cours · ✅ Terminée · ⏸️ En pause.

## Décisions

- Décidé (2026-12-02) : séparer **émission des tokens** (métier) et **transport** (cookies) → [conception-api](07-conception-api.md).
- Décidé (2026-12-03) : workflow TDD « double boucle » (outside-in), voir `.docs/workflow-tdd.md`.
- Décidé (2026-12-04) : focus sur le login avant les autres routes ; pour chaque bug, d'abord le test **rouge**, puis la correction.
- Décidé (2026-12-04) : chaque comportement est testé **au niveau le plus bas capable d'attraper le bug** ; l'E2E ne vérifie que le branchement des couches.
- Décidé (2026-12-04) : la projection `User` → réponse se fait **dans `AuthService`** (`UserResponseDto.from()`), pas dans le controller.
- Décidé (2026-12-05) : email limité à **100** caractères à l'inscription et au login (`AUTH_CONSTANTS.EMAIL_MAX_LENGTH`). 100 suffit pour un usage perso ; la limite standard est 254 (RFC 5321), à revoir si l'app s'ouvre. La colonne reste en `varchar(200)` (plafond technique), donc pas de migration.
- Décidé (2026-12-05) : **pas de relational queries Drizzle** (`db.query.*`, `with: {…}`) ; toutes les requêtes passent par le query builder. Une clé étrangère reste une contrainte **PostgreSQL**, indépendante des relations Drizzle.
- Décidé (2026-12-05) : on se concentre sur le **signIn** ; ce qui touche register est reporté à [register-api](04-register-api.md).
- Dans authService.signIn, les deux logger pour 
- Décidé (2026-12-13) : l'auth navigateur passe par un **cookie `httpOnly`** posé par l'API ; aucun jeton dans le corps des réponses ni dans le JavaScript du front React. Sign-up, sign-in (et `/me`) renvoient **les infos de l'utilisateur** (`id`, `email`, `createdAt`), jamais de jeton ni de hash. Contexte : depuis le passage à `@nestjs/authentication`, `JwtBearerProvider` renvoyait les jetons en JSON (retour en arrière involontaire sur la décision du 2026-12-02).

### Décisions à prendre

- [ ] Mécanisme du cookie : **sessions serveur** de `@nestjs/authentication` (`SessionCookieProvider` + `SignInService`, cookie opaque `__Host-sid`, révocation immédiate, CSRF géré par `SameSite=Lax` + `session.trustedOrigins`, plus de refresh token côté navigateur) **ou** JWT + refresh token transportés en cookies (code maison : `JwtBearerProvider` ne lit que l'en-tête `Authorization`). Recommandé : sessions serveur.
- [ ] Le Bearer JWT reste-t-il proposé en parallèle (client non navigateur) ? Sinon : retirer `accessToken`/`refreshToken` de la config, `JwtAuth`, `DrizzleRefreshTokenStore` et la table `refresh_tokens`.
- [ ] Les sous-tâches 01 à 07 décrivent l'ancienne implémentation (passport, `TokenService` maison, front Angular) : les réécrire pour `@nestjs/authentication` + React, ou créer une sous-tâche « migration vers les sessions cookie » ?

## Conventions de test

| Niveau      | Fichiers                      | Dépendances                                                  | Ce qu'on vérifie                                 |
| ----------- | ----------------------------- | ------------------------------------------------------------ | ------------------------------------------------ |
| Unitaire    | `src/**/tests/*.spec.ts`      | Mockées (`{ provide: X, useValue: { methode: vi.fn() } }`)    | La logique d'une classe, chemin par chemin       |
| Intégration | `src/**/tests/*.int-spec.ts`  | Vraie base PostgreSQL de test (Testcontainers)               | Nos requêtes, notre schéma, les contraintes      |
| E2E         | `test/*.e2e-spec.ts`          | Application Nest complète + base de test                     | Le parcours HTTP réel : statuts, cookies, guards |

- `beforeEach` recrée le module (aucun état partagé) ; `vi.useFakeTimers()` + `vi.setSystemTime()` pour ce qui dépend de l'heure, `vi.useRealTimers()` dans `afterEach` ; un `describe` par méthode, un `it` par comportement.
- Ce qui ne se teste pas en unitaire sur un controller (décorateurs : `ValidationPipe`, `ThrottlerGuard`, `@HttpCode`, `@Public`) se teste en E2E.
- Un test de repository ne teste pas Drizzle mais **nos requêtes et notre schéma** ; un test n'est fiable qu'après l'avoir vu échouer (introduire le bug visé).

### Couvert à un autre niveau (pas d'E2E dédié)

Application de la règle « niveau le plus bas capable d'attraper le bug » : ces comportements ne sont **pas** retestés en E2E, l'E2E ne vérifie que le branchement des couches. Avant d'ajouter un E2E, vérifier qu'il n'est pas déjà dans ce tableau.

| Comportement                          | Couvert par                                                                               | Sous-tâche                        |
| ------------------------------------- | ----------------------------------------------------------------------------------------- | --------------------------------- |
| Contenu du JWT (`sub` = id)           | unitaire `AuthService.signIn` + `tsc`                                                     | [signIn-api](01-signIn-api.md)    |
| Drapeaux et `Max-Age` des cookies     | unitaire `TokenService.sendTokens` + E2E register (même `sendTokens`)                     | [signIn-api](01-signIn-api.md)    |
| Email normalisé, email invalide → 400 | `sign-in.dto.spec.ts`                                                                     | [signIn-api](01-signIn-api.md)    |
| Champ inconnu → 400                   | E2E register (même `ValidationPipe` global)                                               | [register-api](04-register-api.md) |
| Une seule session par utilisateur     | intégration `TokenRepository.createRefreshToken` (remplacement + rollback) | [signIn-api](01-signIn-api.md)    |

## Hors périmètre (backlog)

Voir la section Backlog de [roadmap.md](../roadmap.md) : vérification de l'email, mot de passe oublié, détection de rejeu, multi-sessions.
