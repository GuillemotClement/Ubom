# Chore - ciBackend

La CI backend passe entièrement depuis la PR #36.

- **Issue** : [#27](https://github.com/GuillemotClement/Ubom/issues/27) · **Dépend de** : — · **Feature** : [Chore](../README.md)

## Tâches

—

## Tests

—

## Réalisé

- [x] `hubs.controller.spec.ts` : module de test réparé (`860eaff`)
- [x] `hubs.repository.int-spec.ts` : supprimé, car les règles SQL sont couvertes en E2E (`a374a49`)
- [x] `app.e2e-spec.ts` : supprimé, il n'avait aucun test actif (`a374a49`)
- [x] Les tests unitaires et E2E passent dans la CI ; l'étape `test:int` est en commentaire, car il n'y a plus de test d'intégration (`a374a49`)
- [x] Décidé : les tests E2E des routes du foyer s'ajoutent dans chaque issue
