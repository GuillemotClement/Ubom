# Foyer - introuvable-front

Un foyer introuvable ou interdit affiche la même erreur qu'une panne du serveur. Lui donner son propre message.

- **Issue** : [#40](https://github.com/GuillemotClement/Ubom/issues/40) · **Dépend de** : [22-erreur-front](22-erreur-front.md) · **Feature** : [Foyer](README.md)

## Maquette

![Message « Ce foyer n’existe pas ou tu n’y as pas accès »](../../designs/maquettes/etats-introuvable.png)

## Tâches

### Distinguer une 404 et un identifiant invalide des autres erreurs

- [ ] Utiliser `httpStatus` (`helpers/axiosError.ts`)
- [ ] Confirmer le statut renvoyé par l'API pour un UUID invalide (400 attendu)
- [ ] Remplacer le `throw` de `HubDetailPage` quand l'identifiant manque

### Afficher le message avec le bouton « Voir mes foyers »

- [ ] Message commun, avec un lien vers `/hubs`

### Ne pas relancer la requête après une 404

- [ ] `query-client.ts` : `retry: 1` relance aujourd'hui toutes les erreurs

## Tests

- [ ] ✅ 404 → message « Ce foyer n'existe pas ou vous n'y avez pas accès »
- [ ] ✅ « Voir mes foyers » mène à `/hubs`
- [ ] ⚠️ 404 → pas de bouton « Réessayer », et une seule requête envoyée
- [ ] ⚠️ identifiant invalide dans l'URL → même message
- [ ] ⚠️ erreur 500 → message d'erreur du serveur
- [ ] Vérification manuelle à 390 px

## Réalisé

—
