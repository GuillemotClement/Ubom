# Foyer - liste-api

La liste ne donne pas le nombre de membres, n'affiche pas les demandes envoyées et expose la clé d'invitation. Son état vide n'aide pas l'utilisateur.

- **Issue** : [#33](https://github.com/GuillemotClement/Ubom/issues/33) · **Dépend de** : — · **Feature** : [Foyer](README.md)

## Tâches

### Compléter la liste

- [ ] Ajouter le nombre de membres validés, sans une requête par foyer
- [ ] Inclure les foyers où la demande est « En attente »

### Protéger les données

- [ ] Retirer `invitationKey` de la liste
- [ ] Pour une demande en attente, ne pas renvoyer l'adresse
- [ ] Le détail reste réservé aux membres validés

## Tests

- [ ] ✅ la liste contient le bon nombre de membres
- [ ] ✅ la liste contient mes demandes en attente
- [ ] ⚠️ les demandes en attente ne comptent pas dans le nombre de membres
- [ ] ⚠️ détail d'un foyer en attente → 404
- [ ] ⚠️ la liste ne contient ni foyer refusé ni clé d'invitation

## Réalisé

—
