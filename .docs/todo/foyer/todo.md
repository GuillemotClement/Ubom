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

## Front : queries et cache (TanStack Query)

- Décidé (2026-12-18) : `hub.queries.ts` est la source unique des clés de cache du foyer : factory `hubKeys` hiérarchique + `hubQueries` (`queryOptions`) + hooks de mutation. Les callbacks du hook gèrent le cache, ceux passés à `mutate()` gèrent l'UI (navigation, erreurs de formulaire).
- [ ] Corriger la clé de détail : elle doit contenir l'`id` du foyer (aujourd'hui `["hub"]`, partagée par tous les foyers)
- [ ] Créer la factory `hubKeys` (`all`, `lists`, `details`, `detail(id)`) et `hubQueries` avec `queryOptions`
- [ ] Déplacer la mutation de création de `FormHub` vers `useCreateHub` (invalide la liste)
- [ ] Déplacer la mutation « rejoindre un foyer » de la page liste vers un hook dédié, et définir ce qu'elle invalide
- [ ] Prévoir `useUpdateHub` / `useDeleteHub` : choisir entre invalidation et `setQueryData` / `removeQueries`
- [ ] Vérifier côté API : `details(id)` et `findWithInvitationKey(key)` appellent la même URL `/hubs/:param`
- [ ] Test : après une création, la liste affiche le nouveau foyer sans rechargement
- [ ] Test : ouvrir le foyer A puis le foyer B n'affiche jamais les données de A
