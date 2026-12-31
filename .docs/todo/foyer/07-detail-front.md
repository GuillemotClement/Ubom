# Foyer - detail-front

La page détail affiche les données, mais elle ne suit ni la maquette ni la spec. Attendus : `.docs/specs/foyer/detail.md`. Maquette : `.docs/designs/maquettes/hubs/details/foyer-detail-mixte.png`, et `foyer-detail-mixte-mobile.png` en 390 px. Autres vues (membre, seul), pour le contenu sous l'en-tête : `foyer-detail-porte-membre.png` et `foyer-detail-porte-seul.png`, même dossier.

- **Issue** : [#32](https://github.com/GuillemotClement/Ubom/issues/32) · **Dépend de** : [06-demandesEnAttente-api](06-demandesEnAttente-api.md), [22-erreur-front](22-erreur-front.md) (`Panel`) · **Feature** : [Foyer](README.md)

## Maquette

![Page de détail d’un foyer, vue par son propriétaire](../../designs/maquettes/hubs/details/foyer-detail-mixte.png)

## Tâches

### Appliquer la maquette « mixte »

- [ ] Identité, adresse, membres et demandes en attente
- [ ] Extraire ensuite `HubMemberRow` (une ligne et son menu), `HubInvitation` et `HubDangerZone`, dans `pages/detail/components/`
- [ ] Vue mobile à 390 px
- [ ] Libellés « Validé » et « Refusé » : un `Record<HubStatus, string>` unique, à côté de `hubStatusSchema` dans `hub.schema.ts`, réutilisé par le badge et le filtre

### Gérer les états de la page

Chargement, 404 et erreur du serveur : [22](22-erreur-front.md), [23](23-chargement-front.md) et [24](24-introuvable-front.md).

- [ ] Un seul membre → proposer d'inviter une personne

### Inviter une personne

- [ ] Copier la clé et confirmer la copie

### Afficher les membres

- [ ] Repérer le propriétaire et ma ligne
- [ ] Retirer les boutons sans effet : chaque issue d'action ajoute le sien

### TODO du code

Relevé des commentaires `TODO` de `HubDetailPage` et de ses composants enfants. Un lien → indique la sous-tâche qui porte déjà le travail.

#### `HubDetailPage.tsx`

- [ ] 🟡 Nettoyer le code mort : `acceptedMember` et `deletedMember` commentés, et le point 1 du bloc de commentaires en bas de fichier (`userIsOwner` et `userIsAdmin` sont supprimés)
- [ ] 🟡 Créer un composant réutilisable pour les cadres de la page, bloc « Supprimer le foyer » compris : c'est `Panel` → [22](22-erreur-front.md)
- [ ] 🟡 Créer un composant pour l'adresse (`HubAdressRow.tsx` existe déjà : le réutiliser ou le supprimer)
- [ ] Implémenter le refus et l'acceptation d'une demande → [08](08-demandesEnAttente-front.md)
- [ ] Ajouter un `ErrorBoundary` pour l'erreur « hub id is not found »
- [ ] Créer `HubDisplayError` → [22](22-erreur-front.md)
- [ ] Créer `HubDisplayPending` → [23](23-chargement-front.md)
- [ ] Créer `HubDisplayEmpty` → [24](24-introuvable-front.md)
- [ ] Bloc « Supprimer le foyer » : visible par le propriétaire seulement → [17](17-suppression-front.md)
- [ ] Message « Suppression impossible » : seulement avec plusieurs membres validés → [17](17-suppression-front.md)
- [ ] Bouton « Supprimer » : propriétaire et seul membre. Préciser le rôle du successeur dans cette condition → [17](17-suppression-front.md)
- [ ] Bouton « Désigner un successeur » : plus d'un membre et aucun successeur désigné → [12](12-departs-front.md)
- [ ] 🟡 Hors du JSX, remplacer `{ /* TODO */ }` par `// TODO: ...`

#### `HubMemberList.tsx`

- [ ] 🔴 Appliquer les filtres à la liste : aujourd'hui, tous les membres sont affichés, même refusés ou en attente → [13](13-filtres-front.md)
- [ ] 🔴 Le compteur doit afficher seulement les membres validés (régression de `2dc56ff` : `members.length`)
- [ ] 🟠 Ajouter une `key` sur chaque ligne de la liste des membres
- [ ] Afficher « Propriétaire » sur la ligne du membre : `isOwner` à ajouter dans l'API → [06](06-demandesEnAttente-api.md)
- [ ] Afficher la date d'ajout du membre dans le foyer (nouvelle date à ajouter dans l'API)
- [ ] Menu « … » : afficher seulement les actions permises, et adapter le menu sur sa propre ligne
- [ ] Menu « Définir comme successeur » : visible par le propriétaire, pour un admin, avec plus d'un membre → [12](12-departs-front.md)
- [ ] Menu « Modifier le rôle » : visible par un admin, ouvre une fenêtre → [10](10-role-front.md)
- [ ] Menu « Quitter le foyer » : visible sur sa propre ligne ; le propriétaire désigne d'abord un successeur → [12](12-departs-front.md)
- [ ] Menu « Supprimer le membre » : visible par un admin, sur la ligne d'un autre membre
- [ ] 🟡 Créer un composant réutilisable pour les menus
- [ ] 🟡 Deux `HubRoleBadge` existent (`list/` et `detail/`), avec un style différent : en garder un seul, dans `features/hubs/components/`

#### `FilterSelect.tsx`

- [ ] 🟠 Remplacer `aria-label="Status"` par `aria-label={label}` : le filtre des rôles est annoncé « Status », et les tests ne peuvent pas distinguer les deux filtres

#### `HubHeaderDetail.tsx`

- [ ] 🔴 Corriger le bouton « Modifier » (`FIXME`) : cause probable, l'import de `Link` ci-dessous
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

#### `helpers/`

- [ ] 🟡 `utils.ts` : corriger `firstLetterUppercase` (`TODO: fix`, problème à préciser)

#### `hub.schema.ts` et API

- [ ] 🟡 Définir `HubDetail` et `HubMember` avec un schéma Zod
- [ ] 🟠 Ajouter l'`id` du membre dans l'API et dans `HubMember`, puis comparer les `id` au lieu des emails → [06](06-demandesEnAttente-api.md)

## Tests

### Composant – `HubDetailPage`, contenu

- [ ] ✅ le foyer, l'adresse et les membres sont affichés
- [ ] ✅ copier la clé affiche une confirmation
- [ ] ⚠️ un seul membre → invitation proposée

### Composant – `HubDetailPage`, conditions d'affichage (`HubDetailPage.spec.tsx`), en TDD

Écrire ces tests avant l'implémentation. Règles : « Actions par profil » dans `.docs/specs/foyer/detail.md`. Ils couvrent seulement l'affichage : les actions sont testées dans leur sous-tâche.

- [ ] ✅ propriétaire → « Modifier » et bloc « Supprimer le foyer » affichés
- [ ] ⚠️ simple membre ou administrateur non propriétaire → « Modifier » et bloc « Supprimer le foyer » non affichés
- [ ] ✅ simple membre → « Afficher la clé » affiché
- [ ] ✅ administrateur → « Modifier le rôle » et « Supprimer » dans le menu d'un autre membre
- [ ] ⚠️ simple membre → « Modifier le rôle » et « Supprimer » non affichés
- [ ] ⚠️ ligne du propriétaire → « Supprimer » non affiché (dépend de `isOwner`, [06](06-demandesEnAttente-api.md))
- [ ] ✅ propriétaire → « Définir comme successeur » dans le menu d'un autre membre validé
- [ ] ⚠️ administrateur non propriétaire → « Définir comme successeur » non affiché
- [ ] ✅ ma propre ligne → « Quitter le foyer » affiché
- [ ] ⚠️ ligne d'un autre membre → « Quitter le foyer » non affiché
- [ ] ✅ propriétaire seul membre validé → bouton « Supprimer » du foyer affiché, sans message de blocage
- [ ] ⚠️ propriétaire avec d'autres membres validés → message et « Désigner un successeur » affichés, sans bouton « Supprimer » du foyer

### Composant – `HubDetailPage`, intégration de la liste

- [ ] ✅ les membres reçus de l'API sont affichés (un seul test : les filtres se testent dans `HubMemberList.spec.tsx`, voir [13](13-filtres-front.md))
- [ ] ⚠️ test « simple membre » : ajouter `isOwner: false`, car la factory met `true` par défaut

### Unitaire – `displayDateFrenchFormat()` (`helpers/date.spec.ts`)

- [ ] ✅ une date est affichée au format `jj/mm/aaaa`
- [ ] ⚠️ date invalide → comportement à définir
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

- [ ] Écrire le `filter()` qui gère « Tous », pour le statut et pour le rôle, dans `HubMemberList` → [13](13-filtres-front.md)
- [ ] Afficher « Validé » au lieu de `Valider` avec la prop `items` de `Select`

## Réalisé

- [x] Bloc des demandes : `hub.role` remplace `userIsAdmin`, `userIsOwner` et `useMe()` supprimés ; test « simple membre » avec `role: Membre` (`e43bc53`)
- [x] `HubMemberList` extrait : il reçoit `members` et garde l'état des filtres (`2dc56ff`)
- [x] `FilterSelect` : un seul composant générique (`T extends string`) au lieu d'un composant par filtre, avec des commentaires d'utilisation (`2dc56ff`)
- [x] `"strict": true` dans `tsconfig.app.json` et `tsconfig.node.json` : Zed (TypeScript 5.9) et le projet (6.0) vérifient les mêmes règles (`2dc56ff`)
- [x] `user.email` n'est plus lu sans vérification, et `userIsAdmin` ne plante plus si le membre est introuvable (`ec334d7`)
- [x] Tests du bloc des demandes en attente (`ec334d7`) : administrateur et une demande → bloc affiché avec cette personne seulement ; simple membre → masqué ; aucune demande → masqué
- [x] `HubListUserWaiting` est une `section` nommée « Demandes en attente » (`ec334d7`)
- [x] Factories et mocks de test (`ec334d7`) : `hub.factory.ts` et `hub.handler.ts` dans `features/hubs/test/`, `auth.factory.ts` et `auth.handler.ts` dans `features/auth/test/` ; `hub.utils.ts` supprimé. Règle : une factory vit dans le dossier `test/` de la feature qui possède le type, `src/test/` garde les outils communs
- [x] `renderWithProviders` accepte `route` et `path`, pour les pages qui lisent un paramètre d'URL (`ec334d7`)
- [x] Décidé (2026-12-28) : concept « feuille » pour les états de la page, squelette de chargement reporté en v2
- [x] En-tête extrait dans `HubHeaderDetail`, demandes en attente dans `HubListUserWaiting` (`a6ac18c`) ; noms différents de ceux prévus
- [x] Clé d'invitation affichée à la demande, dans une fenêtre (`94ab5d5`)
- [x] `Select` des statuts et des rôles, avec les options du schéma Zod (`493c3e5`)
