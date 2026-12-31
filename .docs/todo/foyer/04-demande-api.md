# Foyer - demande-api

`POST /hubs/invitation/:hubId` crée une demande, mais rien n'empêche deux lignes pour le même utilisateur et le même foyer. La clé d'invitation n'est pas unique en base et l'identifiant du foyer n'est pas validé.

- **Issue** : [#29](https://github.com/GuillemotClement/Ubom/issues/29) · **Dépend de** : — · **Feature** : [Foyer](README.md)

## Tâches

### Garantir l'unicité en base

- [ ] Contrainte unique sur `hub_user (hub_id, user_id)`
- [ ] Contrainte unique sur `hub.invitation_key`
- [ ] Générer et relire la migration : vérifier d'abord les doublons existants

### Valider l'identifiant du foyer

- [ ] `requestToJoinSchema` : accepter seulement un UUID

### Traiter les demandes répétées

- [ ] Demande en attente ou membre validé → 409
- [ ] Demande refusée → la même ligne repasse à « En attente », et le rôle à « Membre » (sinon un ancien administrateur le retrouve)
- [ ] Convertir la violation d'unicité en 409, pour deux demandes simultanées

### Rôle d'une demande en attente

- [ ] 🟡 Retirer le `FIXME` de `HubsService.requestToJoin()` : le rôle « Membre » est voulu (décision du 2026-12-29)

### Ne plus montrer l'e-mail du propriétaire

- [ ] `findByInvitationKey()` : retirer `owner` de la réponse
- [ ] Retirer `owner` de `hubPreviousSchema` et du tableau de `DialogInvitationKey` dans la même PR, sinon la recherche échoue dans le front

## Tests

- [ ] ✅ demande valide → ligne « Membre », « En attente », `isOwner` à `false`
- [ ] ✅ demande refusée puis renouvelée → même ligne, « En attente », rôle « Membre »
- [ ] ✅ recherche par clé → nom et nombre de membres validés, sans e-mail
- [ ] ⚠️ foyer inconnu → 404
- [ ] ⚠️ UUID invalide → 400
- [ ] ⚠️ demande déjà en attente ou membre validé → 409
- [ ] ⚠️ deux demandes simultanées → une seule ligne
- [ ] ⚠️ deux foyers avec la même clé → refus de la base

## Réalisé

—
