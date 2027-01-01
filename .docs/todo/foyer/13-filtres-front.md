# Foyer - filtres-front

Le détail du foyer renvoie déjà tous les membres visibles. Le filtre se fait donc dans le front, sans nouvelle requête.

- **Issue** : [#23](https://github.com/GuillemotClement/Ubom/issues/23) · **Dépend de** : [#32](https://github.com/GuillemotClement/Ubom/issues/32) · **Feature** : [Foyer](README.md)

## Tâches

### Ajouter les filtres par statut et par rôle

- [ ] Appliquer les filtres à la liste dans `HubMemberList` : les `Select` existent (`FilterSelect`), mais leur choix ne filtre rien. Guide : [07-detail-front](07-detail-front.md)
- [x] Calculer la liste filtrée pendant le rendu, et retirer le state `listMembers` : une copie de `members` ne suit pas les nouvelles données de l'API
- [x] Retirer `handleRoleFilterValue` et `handleStatusFilterValue` : `FilterSelect` reçoit déjà les setters
- [ ] Au départ : seulement les membres validés, avec tous les rôles
- [ ] Les deux filtres se combinent
- [ ] Le filtre par statut est utile seulement à un administrateur ou au propriétaire

### Gérer un résultat vide

- [ ] Message et action pour retirer les filtres

## Tests

Dans `HubMemberList.spec.tsx` (cas déjà préparés avec `it.todo`).

- [ ] ✅ au départ → seulement les membres validés, avec tous les rôles
- [ ] ✅ filtre par statut
- [ ] ✅ filtre par rôle
- [ ] ✅ les deux filtres ensemble
- [ ] ⚠️ aucun résultat → message
- [ ] ⚠️ retirer les filtres → liste complète
- [ ] ⚠️ simple membre → filtre par statut non affiché

## Réalisé

—
