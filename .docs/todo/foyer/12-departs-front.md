# Foyer - departs-front

Un foyer a toujours un seul propriétaire. Avant de partir, le propriétaire désigne un successeur parmi les membres validés.

- **Issue** : [#31](https://github.com/GuillemotClement/Ubom/issues/31) · **Dépend de** : [#22](https://github.com/GuillemotClement/Ubom/issues/22), [11-departs-api](11-departs-api.md) · **Feature** : [Foyer](README.md)

## Tâches

### Brancher le retrait, le départ et la succession

- [ ] Afficher seulement les actions permises au profil
- [ ] Départ du propriétaire : demander d'abord le successeur
- [ ] Demander une confirmation, puis mettre le cache à jour

## Tests

- [ ] ✅ retirer un membre met la liste à jour
- [ ] ✅ quitter le foyer ramène à « Mes foyers »
- [ ] ✅ le propriétaire choisit un successeur, puis quitte le foyer
- [ ] ⚠️ annuler la confirmation → aucune requête
- [ ] ⚠️ échec d'une action → message et liste inchangée

## Réalisé

—
