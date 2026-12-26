# Foyer - creation-api

`POST /hubs` crée le foyer, mais la réponse ne contient pas `role`, `status`, `isOwner` et `isPrincipal`. Le front exige ces champs : d'après le code, il affiche une erreur alors que le foyer est créé.

- **Issue** : [#28](https://github.com/GuillemotClement/Ubom/issues/28) · **Dépend de** : — · **Feature** : [Foyer](README.md)

## Tâches

### Renvoyer un foyer complet à la création

- [ ] `HubsRepository.create()` : ajouter `role`, `status`, `isOwner` et `isPrincipal` à la réponse

## Tests

- [ ] ✅ la réponse contient le foyer et les informations du créateur : administrateur, validé, propriétaire
- [ ] ⚠️ champ vide ou trop long → 400, aucune ligne créée
- [ ] ⚠️ échec de l'ajout du créateur → le foyer n'est pas créé

## Réalisé

—
