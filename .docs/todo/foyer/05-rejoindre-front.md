# Foyer - rejoindre-front

`DialogInvitationKey` cherche un foyer et envoie la demande, mais le résultat s'affiche seulement dans la console. L'utilisateur ne sait pas si sa demande est partie. Voir aussi #16.

- **Issue** : [#30](https://github.com/GuillemotClement/Ubom/issues/30) · **Dépend de** : [#29](https://github.com/GuillemotClement/Ubom/issues/29) · **Feature** : [Foyer](README.md)

## Tâches

### Valider la clé dans le formulaire

- [ ] Même règle que l'API : 10 caractères `A-Za-z0-9`
- [ ] Afficher l'erreur sous le champ

### Afficher le résultat de la recherche

- [ ] État de chargement
- [ ] 404 → « Aucun foyer trouvé »

### Afficher le résultat de la demande

- [ ] Message de succès
- [ ] 409 → expliquer que la demande ou l'adhésion existe déjà
- [ ] Bloquer le bouton pendant l'envoi
- [ ] Invalider la liste des foyers après un succès

### Nettoyer le composant

- [ ] Retirer les `console.log` et le code commenté
- [ ] Vider le formulaire à la fermeture

## Tests

- [ ] ✅ une clé valide affiche le foyer, puis « Rejoindre » affiche le succès
- [ ] ⚠️ clé mal formée → erreur et aucune requête
- [ ] ⚠️ clé inconnue → « Aucun foyer trouvé »
- [ ] ⚠️ demande en double → message adapté
- [ ] ⚠️ erreur du serveur → message et nouvel essai possible
- [ ] ⚠️ double clic → une seule requête

## Réalisé

—
