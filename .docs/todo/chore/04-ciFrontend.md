# Chore - ciFrontend

Le workflow surveille `frontend/`, mais le dossier est `front/` : il ne se lance pas sur les changements du front. Il appelle aussi des scripts et des fichiers absents. Le typecheck et le lint échouent.

- **Issue** : [#26](https://github.com/GuillemotClement/Ubom/issues/26) · **Dépend de** : — · **Feature** : [Chore](README.md)

## Tâches

### Corriger les chemins et la configuration

- [ ] Remplacer `frontend` par `front` dans `ci_frontend.yml`
- [ ] `front/` n'a pas de `.nvmrc` : l'ajouter et le lire avec `node-version-file`
- [ ] Déclarer la version de pnpm (`packageManager` dans `front/package.json`)

### Ajouter les scripts manquants

- [ ] `format:check`, `typecheck` et `test`

### Corriger le typecheck et le lint du front

- [ ] `FormHub.tsx` : import de `../hub.model`, qui n'existe pas
- [ ] `StatusCell.tsx` : type de `variant`
- [ ] `HubDetailPage.tsx` : `id` peut être `undefined`
- [ ] `DialogInvitationKey.tsx` : `errors` n'est pas utilisé
- [ ] Corriger les autres erreurs de `pnpm lint`

### Installer les outils de test du front

- [ ] Ajouter Vitest, Testing Library et un script `test`

## Tests

- [ ] ✅ `FormHub` : un formulaire valide envoie la requête de création
- [ ] ⚠️ `FormHub` : un champ vide affiche une erreur et n'envoie aucune requête

## Réalisé

—
