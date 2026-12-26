# Foyer - principal-api

Un utilisateur choisit son foyer principal parmi les foyers où il est validé. Il a au maximum un foyer principal. La route fonctionne ; il reste à protéger les changements simultanés et à couvrir les cas limites.

- **Issue** : [#19](https://github.com/GuillemotClement/Ubom/issues/19) · **Dépend de** : — · **Feature** : [Foyer](README.md)

## Tâches

### Garantir un seul foyer principal

- [ ] 🔴 `hubs.ts` : index unique partiel sur `hub_user(user_id)` où `is_principal` est vrai, puis migration avec `pnpm db:generate` et `pnpm db:migrate`
- [ ] 🔴 `HubsRepository.setPrincipalHub` : traduire la violation de l'index (`23505`) en 409, sinon la requête perdante répond 500

### Valider l'identifiant

- [ ] 🟠 Contrôleur : utiliser la constante `hubId` (`z.uuid()`) et supprimer `setPrincipalHubSchema`, qui accepte n'importe quelle chaîne

### Définir le premier foyer comme principal

- [ ] 🟠 `HubsRepository.create()` : mettre `isPrincipal` à vrai si l'utilisateur n'a pas encore de foyer principal, dans la même transaction (la réponse complète reste dans [01-creation-api](01-creation-api.md))

### Nettoyer

- [ ] 🟡 `HubsRepository.setPrincipalHub` : retirer le `// }` resté en commentaire
- [ ] 🟡 `app.e2e-spec.ts` : aucun test actif, donc `test:e2e` échoue (`No test found in suite`) ; supprimer le fichier ou y remettre un test

## Tests

### E2E – `PATCH /api/hubs/:id/principal` (`hub.e2e-spec.ts`)

- [ ] 🔴 ⚠️ un autre utilisateur change de foyer principal → le mien ne change pas (commencé, en commentaire)
- [ ] 🔴 ⚠️ deux changements simultanés → un seul foyer principal, réponses 204 et 409
- [ ] ⚠️ id mal formé → 400
- [ ] ⚠️ utilisateur non connecté → 401
- [ ] ⚠️ foyer déjà principal → 204, il reste principal
- [ ] ⚠️ UUID valide mais foyer inconnu → 404
- [ ] ✅ premier foyer créé → principal ; deuxième foyer créé → non principal

## Réalisé

- [x] Décidé : l'utilisateur change de foyer principal librement ; choisir le foyer déjà principal est un succès (`0320b16`)
- [x] Décidé : route `PATCH /hubs/:id/principal`, 204 sans corps (`860eaff`)
- [x] Décidé : pas de test unitaire pour un contrôleur qui délègue seulement ; les routes se testent en e2e (`860eaff`)
- [x] Décidé (2026-12-26) : le premier foyer créé devient automatiquement principal, dans cette sous-tâche
- [x] Décidé (2026-12-26) : index unique partiel en plus de la transaction. La base refuse un deuxième foyer principal, même avec deux requêtes simultanées
- [x] Décidé (2026-12-24) : pas de test du repository. Les règles SQL sont couvertes en e2e ; le rollback de `setPrincipalHub` reste sans test (`860eaff`)

### Code

- [x] `HubsService.setPrincipalHub(userId, hubId)` : contrôle du membre validé avec `isValidateMember`, puis écriture (`0320b16`)
- [x] `HubsRepository.setPrincipalHub` : deux `UPDATE` dans une transaction, erreur si le nouveau foyer n'est pas trouvé (`0320b16`)
- [x] Service : message `Foyer introuvable` dans la `NotFoundException` (`860eaff`)
- [x] Contrôleur : route `PATCH /hubs/:id/principal` (`860eaff`)

### Tests

- [x] Unitaire, service : `hubs.service.spec.ts`, mock de `HubsRepository` (`0320b16`)
- [x] Unitaire, service : membre validé → le repository reçoit `userId` et `hubId` (`0320b16`)
- [x] Unitaire, service : membre non validé → `NotFoundException`, aucune écriture (`0320b16`)
- [x] `hubs.controller.spec.ts` : module réparé, `setPrincipalHub` transmet `userId` et `hubId` au service (`860eaff`)
- [x] E2E : A principal, `PATCH` sur B → 204, B est principal et A ne l'est plus (`860eaff`)
- [x] E2E : utilisateur non membre → 404 avec le message `Foyer introuvable` (`860eaff`)
- [x] E2E : membre « En attente » → 404 avec le message `Foyer introuvable` (`860eaff`)
