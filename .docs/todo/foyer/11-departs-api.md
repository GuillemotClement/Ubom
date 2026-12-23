# Foyer - departs-api

Un foyer a toujours un seul propriétaire. Avant de partir, le propriétaire désigne un successeur parmi les membres validés.

- **Issue** : [#31](https://github.com/GuillemotClement/Ubom/issues/31) · **Dépend de** : [#22](https://github.com/GuillemotClement/Ubom/issues/22) · **Feature** : [Foyer](README.md)

## Tâches

### Retirer un membre

- [ ] Administrateur ou propriétaire seulement
- [ ] Personne ne peut retirer le propriétaire

### Quitter le foyer

- [ ] Tout membre validé, sauf le propriétaire

### Transférer la propriété

- [ ] Propriétaire seulement, vers un membre validé
- [ ] Changer les deux lignes dans une transaction
- [ ] Donner le rôle administrateur au nouveau propriétaire

## Tests

- [ ] ✅ retrait d'un membre
- [ ] ✅ départ d'un membre
- [ ] ✅ transfert : l'ancien propriétaire reste administrateur, le nouveau est propriétaire
- [ ] ⚠️ simple membre qui retire un membre → 403
- [ ] ⚠️ non-propriétaire qui transfère → 403
- [ ] ⚠️ retrait ou départ du propriétaire → 409
- [ ] ⚠️ successeur non validé → 409
- [ ] ⚠️ membre d'un autre foyer → 404
- [ ] ⚠️ échec pendant le transfert → aucun changement

## Réalisé

—
