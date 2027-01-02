# Foyer - demande-api

`POST /hubs/invitation/:hubId` crée une demande, mais rien n'empêche deux lignes pour le même utilisateur et le même foyer. La clé d'invitation n'est pas unique en base et l'identifiant du foyer n'est pas validé.

- **Issue** : [#29](https://github.com/GuillemotClement/Ubom/issues/29) · **Dépend de** : — · **Feature** : [Foyer](README.md)

## Tâches

### Garantir l'unicité en base

- [x] Contrainte unique sur `hub_user (hub_id, user_id)`
- [x] Contrainte unique sur `hub.invitation_key`
- [ ] 🔴 `hubs.enum.ts` : renommer l'enum SQL `role` (nom déjà pris par `users.ts`) et rendre les deux enums visibles de `drizzle-kit`, qui lit seulement `src/database/schema/*.ts`. Détail : [20-finitions-api](20-finitions-api.md)
- [ ] 🔴 Régénérer la migration après ce changement : les deux migrations du 2027-01-02 créent encore `hub_role` et `hub_status`
- [ ] Relire la migration : vérifier d'abord les doublons existants

### Valider l'identifiant du foyer

- [ ] `requestToJoinSchema` : accepter seulement un UUID

### Traiter les demandes répétées

- [ ] Demande en attente ou membre validé → 409
- [ ] Demande refusée → 409 : une nouvelle demande autorisée par un administrateur est dans le [backlog](../roadmap.md#backlog)
- [ ] 🔴 `HubsRepository` : réécrire `findUserStatusForHub()` et `requestToJoin()` sans les anciennes tables
- [ ] Convertir la violation d'unicité en 409, pour deux demandes simultanées : `requestToJoin()` du repository renvoie `false`, et le service doit lire cette valeur

### Rôle d'une demande en attente

- [ ] 🟡 Retirer le `FIXME` de `HubsService.requestToJoin()` : le rôle « Membre » est voulu (décision du 2026-12-29)

### Ne plus montrer l'e-mail du propriétaire

- [ ] `findByInvitationKey()` : retirer `owner` de la réponse
- [ ] Retirer `owner` de `hubPreviousSchema` et du tableau de `DialogInvitationKey` dans la même PR, sinon la recherche échoue dans le front

## Tests

- [ ] ✅ demande valide → ligne « Membre », « En attente », `isOwner` à `false`
- [ ] ✅ recherche par clé → nom et nombre de membres validés, sans e-mail
- [ ] ⚠️ foyer inconnu → 404
- [ ] ⚠️ UUID invalide → 400
- [ ] ⚠️ demande déjà en attente, membre validé ou demande refusée → 409
- [ ] ⚠️ deux demandes simultanées → une seule ligne
- [ ] ⚠️ deux foyers avec la même clé → refus de la base

### Unitaire – `HubsService` (`hubs.service.spec.ts`)

- [ ] ⚠️ `requestToJoin()` : le repository renvoie `false` → `ConflictException`
- [ ] ⚠️ `findByInvitationKey()` : clé inconnue → `NotFoundException`

### Intégration – `HubsRepository` (`hubs.repository.int-spec.ts`)

- [ ] ✅ `findUserStatusForHub()` : renvoie le statut de la ligne, ou `undefined` sans ligne
- [ ] ⚠️ `requestToJoin()` sur une ligne refusée → `false`, et la ligne ne change pas
- [ ] ✅ `getNumberOfMember()` : compte seulement les membres validés

### E2E – `POST /api/hubs/invitation/:hubId` (`hub.e2e-spec.ts`)

- [ ] ✅ demande valide → 201, et la ligne est en base
- [ ] ⚠️ sans cookie de session → 401
- [ ] ⚠️ UUID invalide → 400
- [ ] ⚠️ foyer inconnu → 404
- [ ] ⚠️ seconde demande du même utilisateur → 409

## Réalisé

—
