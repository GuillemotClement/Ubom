# Foyer - detail-front

La page détail affiche les données, mais elle ne suit ni la maquette ni la spec. Attendus : `.docs/specs/foyer/detail.md`. Maquettes : `.docs/designs/maquettes/hubs/details/foyer-detail-porte*.png`.

- **Issue** : [#32](https://github.com/GuillemotClement/Ubom/issues/32) · **Dépend de** : [06-demandesEnAttente-api](06-demandesEnAttente-api.md) · **Feature** : [Foyer](README.md)

## Tâches

### Appliquer la maquette « porte »

- [ ] Identité, adresse, membres et demandes en attente
- [ ] Vue mobile à 390 px
- [ ] Libellés « Validé » et « Refusé »

### Gérer les états de la page

- [ ] Chargement, 404 et erreur du serveur avec « Réessayer »
- [ ] Un seul membre → proposer d'inviter une personne

### Inviter une personne

- [ ] Afficher la clé à la demande, la copier et confirmer la copie

### Afficher les membres

- [ ] Repérer le propriétaire et ma ligne
- [ ] Compter seulement les membres validés
- [ ] Retirer les boutons sans effet : chaque issue d'action ajoute le sien

## Tests

- [ ] ✅ le foyer, l'adresse et les membres sont affichés
- [ ] ✅ copier la clé affiche une confirmation
- [ ] ⚠️ foyer introuvable → message et lien vers « Mes foyers »
- [ ] ⚠️ erreur du serveur → « Réessayer » relance la requête
- [ ] ⚠️ un seul membre → invitation proposée

## Réalisé

—
