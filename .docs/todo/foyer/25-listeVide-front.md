# Foyer - listeVide-front

Un utilisateur sans foyer voit un texte provisoire. Lui proposer de créer ou de rejoindre un foyer.

- **Issue** : [#41](https://github.com/GuillemotClement/Ubom/issues/41) · **Dépend de** : [22-erreur-front](22-erreur-front.md) · **Feature** : [Foyer](README.md)

## Maquette

![Liste vide avec les boutons « Rejoindre » et « Créer un foyer »](../../designs/maquettes/etats-vide.png)

## Tâches

### Remplacer le contenu de `HubEmptyList`

- [ ] Utiliser le message commun. Pas de `Panel` dans la carte de `HubListPage`

### Proposer de créer ou de rejoindre un foyer

- [ ] Lien vers `/hubs/new` et ouverture de `HubJoinDialog`

### Masquer les boutons de l'en-tête quand la liste est vide

- [ ] `HubListPage` ne connaît pas la liste, chargée dans `HubListContent` : choisir où lire `useHubs()`

## Tests

- [ ] ✅ liste vide → message et deux boutons
- [ ] ✅ « Créer un foyer » mène à `/hubs/new`
- [ ] ✅ « Rejoindre un foyer » ouvre la fenêtre
- [ ] ⚠️ au moins un foyer → pas de message, et les boutons de l'en-tête sont visibles
- [ ] ⚠️ erreur 500 → message d'erreur, pas l'état vide
- [ ] Vérification manuelle à 390 px

## Réalisé

—
