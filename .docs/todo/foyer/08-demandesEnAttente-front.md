# Foyer - demandesEnAttente-front

Le détail d'un foyer renvoie tous les membres à tout le monde, sans identifiant ni propriétaire. Aucune route ne permet d'accepter ou de refuser une demande. Règles : `.docs/specs/foyer/detail.md`.

- **Issue** : [#22](https://github.com/GuillemotClement/Ubom/issues/22) · **Dépend de** : [07-detail-front](07-detail-front.md), [06-demandesEnAttente-api](06-demandesEnAttente-api.md) · **Feature** : [Foyer](README.md)

## Tâches

### Afficher les demandes en attente sous l'en-tête

- [ ] Aucun bloc s'il n'y a pas de demande

### Brancher « Accepter » et « Refuser »

- [ ] Bloquer les boutons pendant l'envoi
- [ ] Mettre le cache à jour

## Tests

- [ ] ✅ accepter une demande déplace la personne dans les membres
- [ ] ✅ refuser une demande la retire du bloc
- [ ] ⚠️ aucune demande → aucun bloc vide
- [ ] ⚠️ simple membre → bloc non affiché
- [ ] ⚠️ échec → message et liste inchangée

## Réalisé

—
