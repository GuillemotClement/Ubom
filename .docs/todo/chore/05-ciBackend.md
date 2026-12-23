# Chore - ciBackend

Le workflow existe, mais le typecheck échoue et le test de `HubsController` aussi.

- **Issue** : [#27](https://github.com/GuillemotClement/Ubom/issues/27) · **Dépend de** : — · **Feature** : [Chore](README.md)

## Tâches

### Corriger le typecheck et les tests de l'API

- [ ] `hubs.controller.spec.ts` : le module de test n'est pas compilé (`module.get is not a function`)
- [ ] `hubs.repository.int-spec.ts` : import de `database.js` introuvable et `HubsRepository` non importé

### Vérifier les tests d'intégration et E2E dans la CI

- [ ] Les lancer en local, puis dans la CI (non lancés pendant l'analyse)
- [ ] Remplacer les `it.todo` de `hub.e2e-spec.ts` au fil des issues

## Tests

- [ ] ✅ le test de `HubsController.create()` passe
- [ ] ✅ le test d'intégration de `HubsRepository` démarre et lit la base

## Réalisé

—
