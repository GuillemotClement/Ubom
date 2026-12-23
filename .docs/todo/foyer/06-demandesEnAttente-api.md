# Foyer - demandesEnAttente-api

Le détail d'un foyer renvoie tous les membres à tout le monde, sans identifiant ni propriétaire. Aucune route ne permet d'accepter ou de refuser une demande. Règles : `.docs/specs/foyer/detail.md`.

- **Issue** : [#22](https://github.com/GuillemotClement/Ubom/issues/22) · **Dépend de** : [#29](https://github.com/GuillemotClement/Ubom/issues/29) · **Feature** : [Foyer](README.md)

## Tâches

### Compléter les données d'un membre

- [ ] Ajouter un identifiant de membre et `isOwner` à `hubMembersCols` et `HubMember`

### Limiter la visibilité

- [ ] Un simple membre reçoit seulement les membres validés
- [ ] Un administrateur et le propriétaire reçoivent tous les statuts

### Accepter ou refuser une demande

- [ ] Créer la route et son schéma de validation
- [ ] Réserver l'action à un administrateur validé ou au propriétaire
- [ ] Vérifier que la demande appartient au foyer de l'URL

## Tests

- [ ] ✅ demande acceptée → « Valider »
- [ ] ✅ demande refusée → « Refuser »
- [ ] ✅ administrateur : la liste contient tous les statuts
- [ ] ✅ simple membre : la liste contient seulement les validés
- [ ] ⚠️ simple membre qui traite une demande → 403
- [ ] ⚠️ utilisateur non membre → 404
- [ ] ⚠️ demande déjà traitée → 409
- [ ] ⚠️ demande d'un autre foyer → 404
- [ ] ⚠️ statut inconnu → 400

## Réalisé

—
