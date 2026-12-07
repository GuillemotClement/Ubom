# Design du dashboard Korrweb

Référence visuelle : https://claude.ai/artifact/S8PFQfCMF5uKMusVQdMg4W (rangée « Direction retenue »).
Tokens : `src/styles/global.css` (Tailwind v4 + shadcn, police Inter).

Maquettes de référence (cible visuelle, données fictives) :
- `maquettes/01-accueil.png` : page d'accueil bento
- `maquettes/02-clients.png` : listing clients (coque bento + liste Papier + fiche latérale)
- `maquettes/03-taches-tableau.png` : tâches d'un projet, vue tableau
- `maquettes/04-taches-liste.png` : tâches d'un projet, vue liste Papier
- `maquettes/05-accueil-mobile.png` : accueil en largeur mobile

## Concept

- **Coque « Bento »** : fond `soft`, contenu centré `max-w-dashboard`, en-tête blanc en pilule avec la nav (item actif = fond `night`), puis une grille de tuiles de tailles variées (`rounded-tile`, `gap-4`).
- **Données « Papier »** : listes et tableaux dans une grande tuile blanche, sans cadres ni zébrures. Gros titre `text-display`, étiquettes de colonnes `text-eyebrow`, filet fort `rule-strong` en tête, filets légers `rule-soft` entre les lignes, chiffres en `tabular-nums`, recherche avec seulement un trait souligné, filtres en liens texte.

## Tuiles

- `bg-surface border-line` : par défaut.
- `bg-night text-on-night` : la tuile vedette (CA, fiche, en-tête projet). Une ou deux par écran.
- `bg-lime text-night` : **une seule** info clé par écran.

## Règles

- Le citron est un accent, pas un fond général. Le rouge `danger` est réservé aux retards et à l'urgent.
- Statuts : en cours → citron · retard/urgent → `danger-wash`/`danger-ink` · livré/payé → `success-wash` · brouillon/devis → `line-soft`.
- Rayons : tuile 24px, en-tête 20px, carte dans une tuile 16px, bouton/champ 12px, badge en pilule.
- Bouton principal : fond `lime`, texte `night`. Bouton secondaire : contour `line`.
- Cibles cliquables ≥ 44px. Pages fluides : tout passe en une colonne sur mobile, les tableaux défilent horizontalement.
