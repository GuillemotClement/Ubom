# Foyer - principal-api

Un utilisateur choisit son foyer principal parmi les foyers où il est validé. La route fonctionne. Les finitions (index unique, premier foyer principal, tests restants) sont dans [20-finitions-api](20-finitions-api.md).

- **Issue** : [#19](https://github.com/GuillemotClement/Ubom/issues/19) · **Dépend de** : — · **Feature** : [Foyer](README.md)

## Tâches

### Nettoyer

- [ ] 🟡 `HubsRepository.setPrincipalHub` : retirer le `// }` resté en commentaire
- [ ] 🟡 `app.e2e-spec.ts` : aucun test actif, donc `test:e2e` échoue (`No test found in suite`) ; supprimer le fichier ou y remettre un test

## Réalisé

- [x] Décidé (2026-12-26) : l'index unique, le 409, `z.uuid()`, le premier foyer principal et les 3 tests e2e restants passent dans [20-finitions-api](20-finitions-api.md) ([#35](https://github.com/GuillemotClement/Ubom/issues/35)). Risque accepté : sans l'index, deux requêtes simultanées peuvent créer deux foyers principaux
- [x] Décidé (2026-12-26) : 3 tests e2e restants au lieu de 7. Retirés : id mal formé, non connecté, foyer déjà principal, foyer inconnu (déjà couverts ailleurs ou peu utiles)
- [x] Décidé : l'utilisateur change de foyer principal librement ; choisir le foyer déjà principal est un succès (`0320b16`)
- [x] Décidé : route `PATCH /hubs/:id/principal`, 204 sans corps (`860eaff`)
- [x] Décidé : pas de test unitaire pour un contrôleur qui délègue seulement ; les routes se testent en e2e (`860eaff`)
- [x] Décidé (2026-12-26) : le premier foyer créé devient automatiquement principal ; tâche déplacée dans [20-finitions-api](20-finitions-api.md)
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
