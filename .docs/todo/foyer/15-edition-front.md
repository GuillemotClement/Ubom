# Foyer - edition-front

`PATCH /hubs/:id` échoue toujours : le SQL utilise `hub_user` sans jointure (erreur `42P01`). La page `edit` est vide.

- **Issue** : [#21](https://github.com/GuillemotClement/Ubom/issues/21) · **Dépend de** : [14-edition-api](14-edition-api.md) · **Feature** : [Foyer](README.md)

## Tâches

### Créer la page de modification

- [ ] Réutiliser `FormHub` avec des valeurs initiales
- [ ] Lier le bouton « Modifier » à `/hubs/edit/:id`
- [ ] Ajouter `useUpdateHub` et invalider la liste et le détail

## Tests

- [ ] ✅ le formulaire est pré-rempli
- [ ] ✅ la modification est visible sans rechargement
- [ ] ⚠️ champ invalide → aucune requête
- [ ] ⚠️ 403 → message clair
- [ ] ⚠️ non-propriétaire → bouton « Modifier » non affiché
- [ ] ⚠️ la création fonctionne toujours avec `FormHub`

## Réalisé

—
