# Foyer - erreur-front

Quand le serveur ne répond pas, la page de détail affiche « Error serveur », sans solution. Créer le composant commun des messages de page et l'utiliser pour l'erreur.

- **Issue** : [#38](https://github.com/GuillemotClement/Ubom/issues/38) · **Dépend de** : — · **Feature** : [Foyer](README.md)

## Maquette

![Message d’erreur du serveur avec le bouton « Réessayer »](../../designs/maquettes/etats-erreur.png)

## Tâches

### Créer le cadre `Panel`

- [x] `Panel` (`components/shared/`), avec les variantes `default` et `warning` : voir le guide dans [07-detail-front](07-detail-front.md)

### Créer le composant de message commun

- [x] Composant dans `components/shared/` : icône, titre, texte et boutons, dans un `Panel`
- [x] Icône rouge pour l'erreur, grise pour les autres messages, sans classe de couleur chez l'appelant

### Afficher l'erreur dans le détail et la liste des foyers

- [ ] `HubDetailPage` : message et bouton « Réessayer » (`refetch`)
- [ ] `HubListContent` : remplacer le bloc d'erreur actuel. Pas de `Panel` dans la carte de `HubListPage`

## Tests

- [ ] ✅ erreur 500 → message et bouton « Réessayer »
- [ ] ✅ « Réessayer » relance la requête, puis la page s'affiche
- [ ] ⚠️ serveur injoignable → même message
- [ ] ⚠️ nouvel échec → le message reste affiché
- [ ] ⚠️ l'erreur est annoncée aux lecteurs d'écran (`role="alert"`)
- [ ] Vérification manuelle à 390 px

## Décisions

- Décidé (2027-01-01) : `ErrorState` garde un titre générique, « Impossible d'afficher les données », pour toutes les pages. Il remplace le titre « Impossible d'afficher le foyer » de la maquette.
- Décidé (2027-01-01) : les textes affichés à l'utilisateur utilisent le vouvoiement. Les textes de la maquette, au tutoiement, sont à adapter.

## Réalisé

—
