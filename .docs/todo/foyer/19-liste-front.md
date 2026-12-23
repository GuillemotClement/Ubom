# Foyer - liste-front

La liste ne donne pas le nombre de membres, n'affiche pas les demandes envoyées et expose la clé d'invitation. Son état vide n'aide pas l'utilisateur.

- **Issue** : [#33](https://github.com/GuillemotClement/Ubom/issues/33) · **Dépend de** : [18-liste-api](18-liste-api.md) · **Feature** : [Foyer](README.md)

## Tâches

### Créer l'état vide

- [ ] Proposer de créer ou de rejoindre un foyer

### Compléter la carte d'un foyer

- [ ] Afficher le nombre de membres

### Afficher les demandes en attente

- [ ] Badge « En attente », sans lien vers le détail ni bouton principal

### Adapter la page au mobile

- [ ] Remplacer la grille fixe de quatre colonnes
- [ ] Afficher un état de chargement et retirer les `console.log`

## Tests

- [ ] ✅ la liste affiche les foyers et leur nombre de membres
- [ ] ⚠️ liste vide → actions pour créer ou rejoindre
- [ ] ⚠️ demande en attente → badge et aucun lien vers le détail
- [ ] ⚠️ erreur de chargement → « Réessayer » relance la requête

## Réalisé

—
