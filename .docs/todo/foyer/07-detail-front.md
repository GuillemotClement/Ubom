# Foyer - detail-front

La page détail affiche les données, mais elle ne suit ni la maquette ni la spec. Attendus : `.docs/specs/foyer/detail.md`. Maquette : `.docs/designs/maquettes/hubs/details/foyer-detail-mixte.png`, et `foyer-detail-mixte-mobile.png` en 390 px. Autres vues (membre, seul), pour le contenu sous l'en-tête : `foyer-detail-porte-membre.png` et `foyer-detail-porte-seul.png`, même dossier.

- **Issue** : [#32](https://github.com/GuillemotClement/Ubom/issues/32) · **Dépend de** : [06-demandesEnAttente-api](06-demandesEnAttente-api.md), [22-erreur-front](22-erreur-front.md) (`Panel`) · **Feature** : [Foyer](README.md)

## Maquette

![Page de détail d’un foyer, vue par son propriétaire](../../designs/maquettes/hubs/details/foyer-detail-mixte.png)

## Tâches

### Appliquer la maquette « mixte »

- [ ] Identité, adresse, membres et demandes en attente
- [ ] Extraire `HubDetailHeader`, `HubPendingMembers` et `HubMemberList` de `HubDetailPage`
- [ ] Extraire ensuite `HubMemberRow` (une ligne et son menu), `HubInvitation` et `HubDangerZone`, dans `pages/detail/components/`
- [ ] Déplacer l'état des filtres et les `Select` dans `HubMemberList`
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

### TODO du code

Relevé des commentaires `TODO` de `HubDetailPage` et de ses composants enfants. Un lien → indique la sous-tâche qui porte déjà le travail.

#### `HubDetailPage.tsx`

- [ ] 🔴 Supprimer `userIsOwner` (retourne `true` pour tous les membres) et `userIsAdmin` (peut planter) : utiliser `hub.isOwner` et `hub.role`
- [ ] 🔴 Ne plus lire `user.email` sans vérification : `user` peut valoir `undefined` ou `null`
- [ ] Implémenter le refus et l'acceptation d'une demande → [08](08-demandesEnAttente-front.md)
- [ ] Ajouter un `ErrorBoundary` pour l'erreur « hub id is not found »
- [ ] Créer `HubDisplayError` → [22](22-erreur-front.md)
- [ ] Créer `HubDisplayPending` → [23](23-chargement-front.md)
- [ ] Créer `HubDisplayEmpty` → [24](24-introuvable-front.md)
- [ ] Créer un composant pour chaque `Select` de filtre, avec un commentaire d'utilisation → [13](13-filtres-front.md)
- [ ] Extraire la liste des membres dans un composant, avec une `key` sur chaque ligne
- [ ] Afficher « Propriétaire » sur la ligne du membre : `isOwner` à ajouter dans l'API → [06](06-demandesEnAttente-api.md)
- [ ] Afficher la date d'ajout du membre dans le foyer (nouvelle date à ajouter dans l'API)
- [ ] Menu « … » : afficher seulement les actions permises, et adapter le menu sur sa propre ligne
- [ ] Menu « Définir comme successeur » : visible par le propriétaire, pour un admin, avec plus d'un membre → [12](12-departs-front.md)
- [ ] Menu « Modifier le rôle » : visible par un admin, ouvre une fenêtre → [10](10-role-front.md)
- [ ] Menu « Quitter le foyer » : visible sur sa propre ligne ; le propriétaire désigne d'abord un successeur → [12](12-departs-front.md)
- [ ] Bloc « Supprimer le foyer » : visible par le propriétaire seulement → [17](17-suppression-front.md)
- [ ] Message « Suppression impossible » : seulement avec plusieurs membres validés → [17](17-suppression-front.md)
- [ ] Bouton « Supprimer » : propriétaire et seul membre. Préciser le rôle du successeur dans cette condition → [17](17-suppression-front.md)
- [ ] Bouton « Désigner un successeur » : plus d'un membre et aucun successeur désigné → [12](12-departs-front.md)
- [ ] 🟡 Hors du JSX, remplacer `{ /* TODO */ }` par `// TODO: ...`

#### `HubHeaderDetail.tsx`

- [ ] 🔴 Importer `Link` depuis `react-router`, et non `lucide-react`
- [ ] Ajouter le lien du bouton « Modifier » → [15](15-edition-front.md)

#### `HubListUserWaiting.tsx`

- [ ] 🟠 `onReject` et `onAccept` : ajouter un paramètre qui indique le membre concerné
- [ ] 🟠 Ajouter une `key` sur la `div` du `.map()`
- [ ] Afficher la date de la demande pour rejoindre le foyer

#### `InitialAvatar.tsx`

- [ ] 🟡 Remplacer les classes de couleur reçues en props par des variantes
- [ ] 🟡 Permettre plusieurs tailles

#### `StatusCell.tsx`

- [ ] 🟡 Corriger le type, ou supprimer le fichier : aucun composant ne l'utilise

#### `hub.schema.ts` et API

- [ ] 🟡 Définir `HubDetail` et `HubMember` avec un schéma Zod
- [ ] 🟠 Ajouter l'`id` du membre dans l'API et dans `HubMember`, puis comparer les `id` au lieu des emails → [06](06-demandesEnAttente-api.md)

## Tests

- [ ] ✅ le foyer, l'adresse et les membres sont affichés
- [ ] ✅ copier la clé affiche une confirmation
- [ ] ⚠️ un seul membre → invitation proposée

### Composant – `HubDetailPage`, bloc des demandes en attente (`HubDetailPage.spec.tsx`), en TDD

Les deux cas ⚠️ sont aussi prévus dans [08](08-demandesEnAttente-front.md) : les écrire ici, une seule fois.

- [ ] ✅ administrateur du foyer et une demande en attente → bloc affiché avec l'email de la personne
- [ ] ⚠️ simple membre et une demande en attente → bloc non affiché
- [ ] ⚠️ administrateur du foyer et aucune demande → bloc non affiché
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
