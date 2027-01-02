# Foyer - demandesEnAttente-api

Le détail d'un foyer renvoie tous les membres à tout le monde, sans identifiant ni propriétaire. Aucune route ne permet d'accepter ou de refuser une demande. Règles : `.docs/specs/foyer/detail.md`.

- **Issue** : [#22](https://github.com/GuillemotClement/Ubom/issues/22) · **Dépend de** : [#29](https://github.com/GuillemotClement/Ubom/issues/29) · **Feature** : [Foyer](README.md)

## Tâches

┌───────────────┬─────────────────────────────────────────────────┬───────────────────────────────────────────┐
│     Étape     │                     À faire                     │              Test qui valide              │
├───────────────┼─────────────────────────────────────────────────┼───────────────────────────────────────────┤
│ 1. Schéma     │ Enums renommés et déplacés, migration régénérée │ e2e 401                                   │
├───────────────┼─────────────────────────────────────────────────┼───────────────────────────────────────────┤
│ 2. Repository │ findUserStatusForHub, puis requestToJoin        │ Les 2 tests d'intégration, e2e 201 et 409 │
├───────────────┼─────────────────────────────────────────────────┼───────────────────────────────────────────┤
│ 3. Service    │ false → ConflictException                       │ Le test unitaire du false, à écrire       │
├───────────────┼─────────────────────────────────────────────────┼───────────────────────────────────────────┤
│ 4. Validation │ requestToJoinSchema accepte seulement un UUID   │ e2e 400                                   │
├───────────────┼─────────────────────────────────────────────────┼───────────────────────────────────────────┤
│ 5. Front      │ La nouvelle URL dans hub.service.ts             │ Vérification manuelle                     │
└───────────────┴─────────────────────────────────────────────────┴───────────────────────────────────────────┘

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

- [x] ✅ demande acceptée → « Valider »
- [x] ✅ demande refusée → « Refuser »
- [x] ✅ administrateur : la liste contient tous les statuts
- [x] ✅ simple membre : la liste contient seulement les validés
- [x] ⚠️ simple membre qui traite une demande → 403
- [x] ⚠️ utilisateur non membre → 404
- [x] ⚠️ demande déjà traitée → 409
- [x] ⚠️ demande d'un autre foyer → 404
- [x] ⚠️ statut inconnu → 400

## Réalisé

—
