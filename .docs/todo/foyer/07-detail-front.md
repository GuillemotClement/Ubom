# Foyer - detail-front

La page détail affiche les données, mais elle ne suit ni la maquette ni la spec. Attendus : `.docs/specs/foyer/detail.md`. Maquette : `.docs/designs/maquettes/hubs/details/foyer-detail-mixte.png`, et `foyer-detail-mixte-mobile.png` en 390 px. Autres vues (membre, seul), pour le contenu sous l'en-tête : `foyer-detail-porte-membre.png` et `foyer-detail-porte-seul.png`, même dossier.

- **Issue** : [#32](https://github.com/GuillemotClement/Ubom/issues/32) · **Dépend de** : [06-demandesEnAttente-api](06-demandesEnAttente-api.md), [22-erreur-front](22-erreur-front.md) (`Panel`) · **Feature** : [Foyer](README.md)

## Maquette

![Page de détail d’un foyer, vue par son propriétaire](../../designs/maquettes/hubs/details/foyer-detail-mixte.png)

## Tâches

### Appliquer la maquette « mixte »

- [ ] Identité, adresse, membres et demandes en attente
- [ ] Extraire `HubDetailHeader`, `HubPendingMembers` et `HubMemberList` de `HubDetailPage`
- [ ] Vue mobile à 390 px
- [ ] Libellés « Validé » et « Refusé »

### Gérer les états de la page

Chargement, 404 et erreur du serveur : [22](22-erreur-front.md), [23](23-chargement-front.md) et [24](24-introuvable-front.md).

- [ ] Un seul membre → proposer d'inviter une personne

### Inviter une personne

- [ ] Afficher la clé à la demande, la copier et confirmer la copie

### Afficher les membres

- [ ] Repérer le propriétaire et ma ligne
- [ ] Compter seulement les membres validés
- [ ] Retirer les boutons sans effet : chaque issue d'action ajoute le sien

## Tests

- [ ] ✅ le foyer, l'adresse et les membres sont affichés
- [ ] ✅ copier la clé affiche une confirmation
- [ ] ⚠️ un seul membre → invitation proposée
- [ ] -  

## Hors périmètre

- Changer le rôle 
- Accepter un utilisateur


## Guide : le composant `Panel`

`Panel` est le cadre commun des pages : fond, bordure, arrondi et espacement intérieur. Il ne connaît pas son contenu.

### Créer

Fichier `front/src/components/shared/Panel.tsx` :

```tsx
import { cn } from 'cn';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

const panelVariants = cva('rounded-xl border p-5 md:p-8', {
  variants: {
    variant: {
      default: 'bg-card',
      warning: 'border-orange-300 bg-orange-50',
    },
  },
  defaultVariants: { variant: 'default' },
});

type PanelProps = ComponentProps<'div'> & VariantProps<typeof panelVariants>;

export function Panel({ variant, className, ...props }: PanelProps) {
  return (
    <div className={cn(panelVariants({ variant }), className)} {...props} />
  );
}
```

- `cva` : classes communes d'abord, puis une entrée par variante. `VariantProps` en déduit le type : une variante inconnue est une erreur de compilation.
- `ComponentProps<'div'>` : accepte `children`, `id`, `aria-label`, etc.
- `cn` : fusionne les classes. Celles de l'appelant remplacent celles du composant.

### Utiliser

```tsx
<Panel>…</Panel>
<Panel variant="warning">…</Panel>
<Panel className="mb-5 flex items-center justify-between">…</Panel>
```

Feuille avec des filets d'un bord à l'autre : retirer l'espacement du cadre, et le mettre dans chaque section.

```tsx
<Panel className="divide-y p-0 md:p-0">
  <section className="p-5 md:p-8">…</section>
  <section className="p-5 md:p-8">…</section>
</Panel>
```

### Règles

- La mise en page (`flex`, `grid`) et les marges extérieures (`mb-5`) viennent de l'appelant, jamais de `Panel`.
- Pas de `Panel` dans un `Panel` : séparer les sections avec un filet (`DESIGN.md`).
- Ne pas l'utiliser pour une ligne de liste, un champ, un badge ou une fenêtre `Dialog`.
- Ajouter une variante seulement quand une page en a besoin.

## Guide : filtrer les membres avec un `Select`

Les options viennent du schéma Zod : un statut ajouté au schéma apparaît dans le filtre.

### Préparer les options

Hors du composant, car la liste ne change jamais :

```tsx
type StatusFilter = HubStatus | 'Tous';

const STATUS_FILTERS: StatusFilter[] = ['Tous', ...hubStatusSchema.options];
```

« Tous » n'est pas un statut : il reste hors de `hubStatusSchema`.

### Afficher le `Select`

Dans un composant `HubMemberList`, qui reçoit `members` en prop :

```tsx
const [status, setStatus] = useState<StatusFilter>('Valider');

<Select value={status} onValueChange={(value) => value && setStatus(value)}>
  <SelectTrigger aria-label="Filtrer par statut">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    {STATUS_FILTERS.map((option) => (
      <SelectItem key={option} value={option}>
        {option}
      </SelectItem>
    ))}
  </SelectContent>
</Select>
```

### Règles

- Importer `Select*` depuis `@/components/ui/select`, pas depuis `@base-ui/react` (version sans style).
- Garder `value &&` : `onValueChange` peut envoyer `null`.
- Pas de `useState` après un `return` anticipé (`isError`, `isPending`) : c'est la raison d'extraire `HubMemberList`.
- Garder dans l'état le filtre choisi, pas la liste filtrée : elle se calcule avec `filter()` à chaque rendu.

### À trouver

- [ ] Écrire le `filter()` qui gère « Tous », à la place de `acceptedMember`
- [ ] Afficher « Validé » au lieu de `Valider` avec la prop `items` de `Select`
- [ ] Faire le filtre des rôles avec `hubRoleSchema`

## Réalisé

- [x] Décidé (2026-12-28) : concept « feuille » pour les états de la page, squelette de chargement reporté en v2
