# Foyer - suppression-api

`DELETE /hubs/:id` échoue toujours : le SQL utilise `hub_user` sans jointure (erreur `42P01`). La clé étrangère bloque aussi la suppression, et le contrôle de la propriété est incorrect.

**Précision** : « Supprimer » supprime le foyer et reste réservé au propriétaire seul. Avec plusieurs membres, le propriétaire désigne un successeur puis quitte le foyer : voir #31. **À cadrer** : quelles données de l'ancien propriétaire faut-il effacer ?

- **Issue** : [#18](https://github.com/GuillemotClement/Ubom/issues/18) · **Dépend de** : — · **Feature** : [Foyer](README.md)

## Tâches

### Réparer la suppression

- [ ] `HubsRepository.remove()` : retirer la référence à `hub_user`
- [ ] Supprimer les lignes `hub_user` avec le foyer (aujourd'hui, `onDelete: 'restrict'` bloque)
- [ ] `HubsService.remove()` : propriétaire seulement, et seulement s'il est le seul membre validé

### Renvoyer les bons codes HTTP

- [ ] 403 si l'utilisateur n'est pas propriétaire, 409 si d'autres membres validés existent

## Tests

- [ ] ✅ suppression par un propriétaire seul : le foyer et ses lignes `hub_user` disparaissent
- [ ] ⚠️ simple membre ou administrateur non propriétaire → 403
- [ ] ⚠️ utilisateur non membre → 404
- [ ] ⚠️ autres membres validés → 409
- [ ] ⚠️ seulement des demandes en attente → suppression acceptée

## Réalisé

—
