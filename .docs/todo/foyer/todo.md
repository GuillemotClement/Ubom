- A la creation du foyer, l'user qui creer est automatiquement 'isOwner' true et role proprietaire
- Si je suis proprietaire, je dois definir un descendant pour donner le role prop a cet user. Je ne peux pas supprimer le foyer si le descendant n'est pas definis -> uniquement si plusieurs membre dans le foyer
- seul le proprietaire peut supprimer le foyer
- si un seul membre, alors la suppression est valide

## Clé d'invitation

- Décidé (2026-12-17) : clé de 10 caractères `A-Za-z0-9`, générée avec `randomInt` de `node:crypto` à la création du foyer. Permanente pour le moment.
- [ ] Générer la clé dans `HubsService.generateInvitationKey()` et la passer au repository dans `create()`
- [ ] Ajouter `.unique()` sur `hub.invitation_key`
- [ ] Ne pas exposer la clé dans les réponses (`Hub` sans `invitationKey`, `returning(hubColumns)`)
- [ ] Générer et relire la migration (attention aux foyers existants : colonne `NOT NULL` sans valeur par défaut)
- [ ] Test : la clé transmise au repository respecte `/^[A-Za-z0-9]{10}$/`
- [ ] Test : deux créations donnent deux clés différentes
- [ ] Test (intégration) : deux foyers avec la même clé → violation d'unicité
- [ ] Plus tard : permettre à un admin de régénérer la clé
