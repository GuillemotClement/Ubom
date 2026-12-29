# Foyer - edition-api

`PATCH /hubs/:id` échoue toujours : le SQL utilise `hub_user` sans jointure (erreur `42P01`). La page `edit` est vide.

- **Issue** : [#21](https://github.com/GuillemotClement/Ubom/issues/21) · **Dépend de** : — · **Feature** : [Foyer](README.md)

## Tâches

### Réparer la modification

- [ ] `HubsRepository.update()` : retirer la référence à `hub_user` et aux colonnes jointes
- [ ] Renvoyer un foyer complet

### Réserver la modification au propriétaire

- [ ] `HubsService.update()` : 403 au lieu de 401. La condition actuelle (`role !== ADMIN && status !== VALIDER`) laisse passer un simple membre validé

## Tests

- [ ] ✅ le propriétaire modifie un ou plusieurs champs
- [ ] ⚠️ administrateur non propriétaire ou simple membre → 403
- [ ] ⚠️ utilisateur non membre → 404
- [ ] ⚠️ champ vide ou trop long → 400

## Réalisé

—
