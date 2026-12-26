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

## Retrouver un foyer par sa clé d'invitation

Un utilisateur saisit la clé d'un foyer, le voit, puis pourra demander à le rejoindre.

À décider :

- [ ] Montrer l'e-mail du propriétaire à un non-membre (fait aujourd'hui), ou un nom affiché ?

### API

- [ ] `findHubOwner` : filtrer sur `isOwner` (aujourd'hui renvoie un membre quelconque) et gérer l'absence de propriétaire
- [ ] Test : clé existante, utilisateur non membre → foyer trouvé, sans `invitationKey` ni membres
- [ ] Test : clé inconnue → 404 ; clé mal formée → 400

### Front

- [ ] Type de retour de `hubService.findWithInvitationKey` : `{ name, owner, members }`, pas `Hub`
- [ ] `DialogInvitationKey` : `TableHead` au lieu de `TableHeader` pour les colonnes
- [ ] Valider le format de la clé dans le formulaire
- [ ] Afficher « aucun foyer trouvé » sur un 404 (`handleError` répond aujourd'hui « Serveur indisponible »)
- [ ] Test : la soumission affiche le foyer ; clé inconnue → message d'erreur

### Réalisé

- [x] Décidé : `useQuery` déclenchée à la soumission, la clé validée est gardée dans un state (non commité)
- [x] `hubKeys.byInvitationKey(key)` et hook `useFindHubWithInvitationKey` (non commité)
- [x] Décidé : route `GET /hubs/invitation/:key`, la clé dans l'URL car c'est une lecture et qu'elle sert seulement à demander à rejoindre (non commité)
- [x] URL de `hubService.findWithInvitationKey` (non commité)
- [x] `enabled: key !== ""` et formulaire de `DialogInvitationKey` branché : aucune requête avant la soumission (non commité)
- [x] `GET /hubs/invitation/:key` : format de la clé validé, 404 si la clé est inconnue (non commité)
- [x] La réponse ne contient que `name`, `owner` et `members` (nombre de membres validés), filtrée dans le service (non commité)

## Demander à rejoindre un foyer

### API

- [ ] `HubsRepository.requestToJoin` : l'insert échoue (`22P02`), il écrit les libellés des enums dans les colonnes uuid au lieu des identifiants reçus
- [ ] Empêcher deux lignes `hub_user` pour le même couple utilisateur / foyer, et choisir la réponse HTTP à une demande en double
- [ ] Test (intégration) : demande valide → ligne créée avec le rôle « Membre », le statut « En attente » et `isOwner` à `false`
- [ ] Test : foyer inconnu → 404 ; demande en double ou utilisateur déjà membre → refusée

## Définir le foyer principal

Un utilisateur choisit son foyer principal parmi les foyers où il est validé. Un seul foyer principal par utilisateur. Développement en TDD, en commençant par le service.

À décider :

- [ ] Unicité : transaction seule, ou transaction + index unique partiel sur `hub_user(user_id)` où `is_principal` est vrai (proposition) ?

### API

- [ ] Contrôleur : valider l'`id` avec `z.uuid()` (constante `hubId`) et supprimer `setPrincipalHubSchema`
- [ ] Test (e2e) : id mal formé → 400
- [ ] Test (e2e) : utilisateur non connecté → 401
- [ ] `app.e2e-spec.ts` : le fichier ne contient aucun test actif, donc `test:e2e` échoue (`No test found in suite`) ; le supprimer ou y remettre un test
- [ ] 🔴 Test (e2e) : membre « En attente » → 404 (la règle « validé » est dans le SQL)
- [ ] 🔴 Test (e2e) : un autre utilisateur change de foyer principal → le mien ne change pas

### Front

Proposition : TDD avec Vitest, Testing Library et MSW, un test à la fois, dans cet ordre.

- [ ] Prérequis : installer `user-event` et MSW ([04-ciFrontend](../chore/04-ciFrontend.md#installer-les-outils-de-test-du-front))
- [ ] Test (`HubListContent`, MSW) : après le clic, le `PATCH` part avec l'`id` du foyer choisi et le badge passe sur ce foyer
- [ ] `HubCard` : brancher le bouton « Définir comme principal » et invalider la liste et le détail
- [ ] Test : requête en cours → le bouton est désactivé
- [ ] Test : l'API répond 404 → un message d'erreur est visible et le badge ne change pas

### Réalisé

- [x] Décidé : l'utilisateur change de foyer principal librement ; choisir le foyer déjà principal est un succès (`0320b16`)
- [x] `hubs.service.spec.ts` : mock de `HubsRepository` (`0320b16`)
- [x] `HubsService.setPrincipalHub(userId, hubId)` : contrôle du membre validé avec `isValidateMember`, puis écriture (`0320b16`)
- [x] `HubsRepository.setPrincipalHub` : deux `UPDATE` dans une transaction, erreur si le nouveau foyer n'est pas trouvé (`0320b16`, pas encore testé en base)
- [x] Test (unitaire, service) : membre validé → le repository reçoit `userId` et `hubId` (`0320b16`)
- [x] Test (unitaire, service) : membre non validé → `NotFoundException`, aucune écriture (`0320b16`)
- [x] Décidé : route `PATCH /hubs/:id/principal`, 204 sans corps (non commité)
- [x] `hubs.controller.spec.ts` : module réparé, `setPrincipalHub` transmet `userId` et `hubId` au service (non commité)
- [x] Décidé : pas de test unitaire pour un contrôleur qui délègue seulement ; les routes se testent en e2e (non commité)
- [x] Test (e2e) : A principal, `PATCH` sur B → 204, B est principal et A ne l'est plus (non commité)
- [x] Décidé (2026-12-24) : pas de test du repository. Les règles SQL sont couvertes en e2e ; le rollback de `setPrincipalHub` reste sans test (non commité)
- [x] Service : message `Foyer introuvable` dans la `NotFoundException` (non commité)
- [x] Test (e2e) : utilisateur non membre → 404 avec le message `Foyer introuvable` (non commité)
- [x] Test (`HubCard`) : badge « Principal » et bouton « Définir comme principal » selon `isPrincipal` (`bb62786`)
- [x] `HubCard` : le badge affiche « Principal » au lieu d'un booléen (`bb62786`)
