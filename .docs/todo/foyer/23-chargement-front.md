# Foyer - chargement-front

Pendant le chargement, les pages affichent un simple texte. Ajouter un indicateur commun. Le squelette viendra en v2 : [21-finitions-front](21-finitions-front.md).

- **Issue** : [#39](https://github.com/GuillemotClement/Ubom/issues/39) · **Dépend de** : [22-erreur-front](22-erreur-front.md) · **Feature** : [Foyer](README.md)

## Maquette

![Indicateur de chargement au centre de la feuille](../../designs/maquettes/etats-chargement.png)

## Tâches

### Créer le composant de chargement

- [ ] Composant dans `components/shared/` : indicateur et texte reçu en prop, dans un `Panel`
- [ ] Respecter `prefers-reduced-motion` (`motion-reduce:` de Tailwind)

### L'utiliser dans le détail et la liste des foyers

- [ ] `HubDetailPage`
- [ ] `HubListContent`

## Tests

- [ ] ✅ requête en cours → indicateur et texte visibles
- [ ] ✅ données reçues → l'indicateur disparaît
- [ ] ⚠️ échec → l'erreur remplace l'indicateur
- [ ] ⚠️ le chargement est annoncé aux lecteurs d'écran (`role="status"`)
- [ ] Vérification manuelle à 390 px

## Réalisé

—
