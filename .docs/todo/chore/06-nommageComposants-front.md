# Chore - nommageComposants-front

Les composants du front n'ont pas le même ordre de mots (`HubCard`, mais `FormHub`). Les renommer selon la [convention](../../nommage-composants.md), sans changer leur comportement.

- **Issue** : [#34](https://github.com/GuillemotClement/Ubom/issues/34) · **Dépend de** : [04-ciFrontend](done/04-ciFrontend.md) (typecheck au vert, pour détecter un import oublié) · **Feature** : [Chore](README.md)

## Tâches

### Renommer les composants des foyers

- [ ] `FormHub` → `HubForm`
- [ ] `HubBadgeRole` → `HubRoleBadge` (corriger aussi la faute dans `HubBagdeRoleProps`)
- [ ] `HubBadgeStatus` → `HubStatusBadge`
- [ ] `DisplayList` → `HubList`
- [ ] `DisplayEmptyList` → `HubEmptyList`
- [ ] `DialogInvitationKey` → `HubJoinDialog`
- [ ] `AdressRow` → `HubAddressRow`
- [ ] `ButtonReturn` → `BackButton`

### Renommer les composants communs

- [ ] `HeaderPage` → `PageHeader`
- [ ] `HeaderDescription` → `PageHeaderText`
- [ ] `BadgeIcon` → `InitialAvatar`
- [ ] `FormInputFieldText` → `FormTextField`
- [ ] Aligner les types des props des composants de formulaire : `InputFieldText` → `FormTextFieldProps`, `FormButttons` → `FormButtonsProps`
- [ ] `Homepage` → `HomePage`

### Supprimer le doublon

- [ ] `StatusCell` : le remplacer par `HubStatusBadge` dans un `TableCell`. Le badge « Valider » passera au vert dans la page de détail

### Déplacer les tests

- [ ] `HubCard.spec.tsx` : à côté de `HubCard.tsx`
- [ ] `hub.utils.ts` (`buildHub`) : dans `features/hubs/`

### Passer aux exports nommés

- [ ] Remplacer `export default function X` par `export function X`, et adapter les imports : `import { X } from '…'`

## Tests

- [ ] ✅ `pnpm typecheck`, `pnpm lint`, `pnpm test` et `pnpm build` passent après les renommages, sans changer les assertions des tests
- [ ] ✅ `HubStatusBadge` : affiche le libellé du statut reçu
- [ ] ⚠️ Page de détail : chaque membre affiche son propre statut (« Valider », « En attente », « Refuser »)
- [ ] ✅ Vérification manuelle : la liste, le détail et la création d'un foyer s'affichent comme avant

## Réalisé

- [x] Décidé (2026-12-26) : exports nommés, car `export default` laisse un import changer le nom sans erreur (`HubDetailPage.tsx` importe `BadgeIcon` sous le nom `Badge`)
- [x] Convention écrite dans `.docs/nommage-composants.md` (non commité)
- [x] Snippet `nrc` (`.vscode/react.code-snippets`) : génère un export nommé (non commité)
