# Convention de nommage – Composants React (front)

Décidé le 2026-12-26. S'applique aux composants de `front/src`, sauf `components/ui` : ces noms viennent de shadcn.

## La règle

**`[Domaine][Précision][Type]`**, en anglais et en PascalCase, avec le type toujours à la fin.

```
Hub + Status + Badge  →  HubStatusBadge
```

1. **Le type en dernier** : `Card`, `Badge`, `Form`, `List`, `Dialog`, `Button`, `Row`, `Page`…
2. **Le domaine en premier** si le composant est lié à une feature (`HubCard`). Pas de domaine s'il est générique (`BackButton`).
3. **Le nom dit ce que c'est, pas ce qu'il fait** : `HubList`, pas `DisplayList`.
4. **Fichier = composant = props** : `HubCard.tsx` contient `HubCard` et `HubCardProps`.
5. **Un composant par fichier, avec un export nommé** : `export function HubCard`, pas `export default`. TypeScript signale alors un import qui se trompe de nom.

| ✅ Correct | ❌ À éviter | Raison |
| --- | --- | --- |
| `HubForm` | `FormHub` | Le type est au début |
| `HubStatusBadge` | `HubBadgeStatus` | Le type est au milieu |
| `HubList` | `DisplayList` | Le nom décrit une action, et le domaine manque |

## Où ranger un composant

| Utilisé par | Dossier |
| --- | --- |
| Une seule page | `features/<feature>/pages/<page>/components/` |
| Plusieurs pages d'une feature | `features/<feature>/components/` |
| Plusieurs features | `components/shared/` |

Un composant commence au plus près de son usage. Il remonte d'un niveau quand un deuxième endroit en a besoin.

## Tests

Le test est à côté du composant et porte le même nom : `HubCard.tsx` et `HubCard.spec.tsx`.

## Autres fichiers

- Page : `[Domaine][Action]Page`, ex. `HubListPage`, `HubDetailPage`.
- Fichiers d'une feature sans composant : `<domaine>.<rôle>.ts` en minuscules, ex. `hub.service.ts`, `hub.queries.ts`.
