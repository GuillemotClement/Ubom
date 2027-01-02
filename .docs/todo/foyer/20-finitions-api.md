# Foyer - finitions-api

Regroupe les finitions non bloquantes des features Foyer déjà livrées. Une feature pas encore développée garde ses tests dans sa propre sous-tâche.

- **Issue** : [#35](https://github.com/GuillemotClement/Ubom/issues/35) · **Dépend de** : [02-principal-api](done/02-principal-api.md) · **Feature** : [Foyer](README.md)

## Tâches

### Garantir un seul foyer principal

- [ ] 🔴 `hubs.ts` : index unique partiel sur `hub_user(user_id)` où `is_principal` est vrai, puis migration avec `pnpm db:generate` et `pnpm db:migrate`
- [ ] 🔴 `HubsRepository.setPrincipalHub` : traduire la violation de l'index (`23505`) en 409, sinon la requête perdante répond 500

### Valider l'identifiant

- [ ] 🟠 Contrôleur : utiliser la constante `hubId` (`z.uuid()`) et supprimer `setPrincipalHubSchema`, qui accepte n'importe quelle chaîne

### Définir le premier foyer comme principal

- [ ] 🟠 `HubsRepository.create()` : mettre `isPrincipal` à vrai si l'utilisateur n'a pas encore de foyer principal, dans la même transaction (la réponse complète reste dans [01-creation-api](01-creation-api.md))

### Remplacer les tables `hub_role` et `hub_status` par des enums PostgreSQL

- [ ] 🔴 `hubs.ts` : exporter les deux `pgEnum`, et leur donner un nom SQL propre (`role` est déjà pris par `users.ts`)
- [ ] 🔴 `hubs.model.ts` : déduire les types `HubRole` et `HubStatus` des enums, puis supprimer `hubs.enum.ts`
- [ ] 🔴 Repository et service : lire `hubUser.role` et `hubUser.status`, retirer les jointures, `findRoleByName` et `findStatusByName`
- [ ] 🔴 Front : aligner `hubRoleSchema` et `hubStatusSchema` sur les nouvelles valeurs, avec les libellés français séparés
- [ ] Régénérer les migrations, puis supprimer `src/database/seed.sql`

### Nettoyer

- [ ] 🟡 `HubsRepository.setPrincipalHub` : retirer le `// }` resté en commentaire

## Tests

### E2E – foyer principal (`hub.e2e-spec.ts`)

- [ ] 🔴 ⚠️ un autre utilisateur change de foyer principal → le mien ne change pas (commencé, en commentaire)
- [ ] 🔴 ⚠️ deux changements simultanés → un seul foyer principal, chaque réponse est 204 ou 409
- [ ] ✅ premier foyer créé → principal ; deuxième foyer créé → non principal

## Réalisé

—
