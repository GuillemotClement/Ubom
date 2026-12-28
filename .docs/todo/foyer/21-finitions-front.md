# Foyer - finitions-front

Corrige un défaut du foyer principal et ajoute les tests restants de la création d'un foyer.

- **Issue** : [#35](https://github.com/GuillemotClement/Ubom/issues/35) · **Dépend de** : — · **Feature** : [Foyer](README.md)

## Tâches

### Foyer principal

- [ ] 🟠 `useSetIsPrincipalHub` : invalider aussi `hubKeys.details()` (la page détail affiche « Principale ») et renvoyer la promesse, pour garder le bouton désactivé jusqu'au rechargement
- [ ] 🟡 Renommer `renderwithProviders.tsx` en `renderWithProviders.tsx`, comme la fonction

### Plus tard

- [ ] 🟡 Page de détail : remplacer l'indicateur de chargement par le squelette de `.docs/designs/maquettes/etats-concept-bandeau.png`
- [ ] 🟡 Fixer des seuils de couverture (`thresholds`), quand les pages principales auront des tests

## Tests

### Foyer principal

- [ ] ⚠️ détail de B déjà ouvert, puis B choisi comme principal → le détail affiche « Principale »
- [ ] 🟡 `HubCard`, présence du bouton : `getByRole` au lieu de `queryByRole`, pour un message d'échec plus clair

### Composant – `FormHub`

- [ ] ✅ un formulaire valide envoie la requête de création
- [ ] ⚠️ un champ vide affiche une erreur et n'envoie aucune requête

## Réalisé

—
