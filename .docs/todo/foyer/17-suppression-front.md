# Foyer - suppression-front

`DELETE /hubs/:id` échoue toujours : le SQL utilise `hub_user` sans jointure (erreur `42P01`). La clé étrangère bloque aussi la suppression, et le contrôle de la propriété est incorrect.

**Précision** : « Supprimer » supprime le foyer et reste réservé au propriétaire seul. Avec plusieurs membres, le propriétaire désigne un successeur puis quitte le foyer : voir #31. **À cadrer** : quelles données de l'ancien propriétaire faut-il effacer ?

- **Issue** : [#18](https://github.com/GuillemotClement/Ubom/issues/18) · **Dépend de** : [16-suppression-api](16-suppression-api.md) · **Feature** : [Foyer](README.md)

## Tâches

### Supprimer un foyer

- [ ] Demander une confirmation
- [ ] Ajouter `useDeleteHub`, retirer le détail du cache et revenir à la liste

### Expliquer une suppression bloquée

- [ ] Autres membres validés → expliquer qu'il faut transférer la propriété, puis quitter le foyer

## Tests

- [ ] ✅ la suppression ramène à une liste à jour
- [ ] ⚠️ annuler la confirmation → aucune requête
- [ ] ⚠️ autres membres validés → explication et aucune suppression
- [ ] ⚠️ non-propriétaire → action non affichée

## Réalisé

—
