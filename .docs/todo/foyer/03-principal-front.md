# Foyer - principal-front

Le bouton « Définir comme principal » appelle l'API et le badge change de carte. Il reste à mettre à jour la page détail et deux petites retouches.

- **Issue** : [#19](https://github.com/GuillemotClement/Ubom/issues/19) · **Dépend de** : [02-principal-api](02-principal-api.md) (la route existe déjà : le front peut commencer) · **Feature** : [Foyer](README.md)

## Tâches

- [ ] 🟠 `useSetIsPrincipalHub` : invalider aussi `hubKeys.details()` (la page détail affiche « Principale ») et renvoyer la promesse, pour garder le bouton désactivé jusqu'au rechargement
- [ ] 🟡 Renommer `renderwithProviders.tsx` en `renderWithProviders.tsx`, comme la fonction

## Tests

- [ ] 🟡 `HubCard`, présence du bouton : `getByRole` au lieu de `queryByRole`, pour un message d'échec plus clair

## Hors périmètre

- Masquer le bouton pour un foyer « En attente » : [19-liste-front](19-liste-front.md).
- Afficher les données du foyer principal sur la page d'accueil.

## Réalisé

- [x] Outils de test : `user-event`, MSW et `VITE_BACKEND_URL` (`8e09a58`)
- [x] Fonction de rendu commune `renderWithProviders` et faux backend `mockHubsApi`
- [x] `hubService.setIsPrincipalHub(hubId)` : `PATCH /hubs/:id/principal` (`d10de1d`)
- [x] `useSetIsPrincipalHub` : invalide la liste après le succès (`d10de1d`)
- [x] `HubCard` : mutation au clic, bouton désactivé pendant la requête, message d'erreur, carte ciblable par le nom du foyer
- [x] Test (`HubListContent`) : clic sur B → le badge passe de A à B
- [x] Test (`HubListContent`) : requête en cours → bouton désactivé (`d555357`)
- [x] Test (`HubListContent`) : échec → message visible (`d555357`)
- [x] Test (`HubCard`) : les 4 tests utilisent la fonction de rendu commune (`d10de1d`)
- [x] Vérification manuelle : changement de foyer principal, puis détail de l'ancien et du nouveau
- [x] Décidé (2026-12-26) : un seul message pour tous les échecs, « Impossible de modifier le foyer », écrit dans `HubCard` sans passer par `handleError`
- [x] Décidé (2026-12-26) : le message d'erreur s'affiche dans la carte, sans bibliothèque de notification
- [x] Test (`HubCard`) : badge « Principal » et bouton « Définir comme principal » selon `isPrincipal` (`bb62786`)
- [x] `HubCard` : le badge affiche « Principal » au lieu d'un booléen (`bb62786`)
