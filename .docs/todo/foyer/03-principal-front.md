# Foyer - principal-front

Le badge « Principal » et le bouton « Définir comme principal » s'affichent, mais le clic ne fait rien. Il reste à appeler l'API et à mettre l'écran à jour.

- **Issue** : [#19](https://github.com/GuillemotClement/Ubom/issues/19) · **Dépend de** : [02-principal-api](02-principal-api.md) (la route existe déjà : le front peut commencer) · **Feature** : [Foyer](README.md)

## Tâches

### Préparer les tests

- [x] 🔴 Installer `user-event` et MSW, et définir `VITE_BACKEND_URL` ([04-ciFrontend](../chore/04-ciFrontend.md#installer-les-outils-manquants))
- [ ] 🔴 Créer une fonction de rendu commune dans `src/test/` : `MemoryRouter` et un `QueryClient` neuf, avec `retry: false`
- [ ] 🟡 Sortir le faux backend du test dans `mockHubsApi(hubs)` (`GET` et `PATCH`), à côté de `buildHub`

### Brancher le bouton

- [x] 🔴 `hubService.setPrincipal(hubId)` : `PATCH /hubs/:id/principal`, réponse 204 sans corps à lire
- [x] 🔴 `useSetPrincipalHub` dans `hub.queries.ts` : après le succès, invalider `hubKeys.lists()` et `hubKeys.details()`, car l'ancien et le nouveau foyer changent
- [x] 🔴 `HubCard` : appeler la mutation au clic et retirer le `TODO`
- [x] 🟠 `HubCard` : désactiver le bouton pendant la requête
- [x] 🟠 `HubCard` : afficher « Impossible de modifier le foyer » avec `role="alert"` si la requête échoue
- [x] 🟠 `HubCard` : permettre de cibler une carte par le nom du foyer, pour les lecteurs d'écran et pour `within` dans les tests

## Tests

### Composant – `HubListContent`, avec MSW

- [x] ✅ clic sur le bouton du foyer B → le badge passe de A à B, et A affiche de nouveau le bouton
- [x] ⚠️ requête en cours → le bouton est désactivé
- [x] ⚠️ réponse 404 → un message d'erreur est visible, le badge reste sur A et le bouton redevient actif

### Composant – `HubCard`

- [x] Adapter les 4 tests existants à la fonction de rendu commune : ils échoueront dès que `HubCard` utilisera une mutation
- [ ] 🟡 Test de présence du bouton : `getByRole` au lieu de `queryByRole`, pour un message d'échec plus clair

### Vérification manuelle

- [x] Changer de foyer principal, puis ouvrir le détail de l'ancien et du nouveau : les deux sont à jour

## Ordre d'implémentation (TDD)

| #   | Test à écrire d'abord               | Code qu'il demande                                 |
| --- | ----------------------------------- | -------------------------------------------------- |
| 1   | Le badge passe de A à B             | Service, `useSetPrincipalHub`, clic dans `HubCard` |
| 2   | Bouton désactivé pendant la requête | `isPending` dans `HubCard`                         |
| 3   | Réponse 404                         | Message d'erreur                                   |

## Hors périmètre

- Masquer le bouton pour un foyer « En attente » : [19-liste-front](19-liste-front.md).
- Afficher les données du foyer principal sur la page d'accueil.

## Réalisé

- [x] Décidé (2026-12-26) : un seul message pour tous les échecs, « Impossible de modifier le foyer », écrit dans `HubCard` sans passer par `handleError`
- [x] Décidé (2026-12-26) : le message d'erreur s'affiche dans la carte, sans bibliothèque de notification
- [x] Test (`HubCard`) : badge « Principal » et bouton « Définir comme principal » selon `isPrincipal` (`bb62786`)
- [x] `HubCard` : le badge affiche « Principal » au lieu d'un booléen (`bb62786`)
