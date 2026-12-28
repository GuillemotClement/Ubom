# Design d'Ubom

Tokens : `front/src/index.css` (Tailwind v4 + shadcn, police Inter).

## Style retenu : Sobre (2026-12-22)

Maquettes de référence (cible visuelle, données fictives) :
- `maquettes/foyer-detail.png` et `maquettes/foyer-detail-mobile.png` : détail d'un foyer, vu par son propriétaire
- `maquettes/foyer-creation.png` et `maquettes/foyer-creation-mobile.png` : création d'un foyer, avec un champ en erreur

Propositions pour le détail d'un foyer, à départager (attendus : `.docs/specs/foyer/detail.md`), dans `maquettes/hubs/details/` :
- `foyer-detail-sections.png` : une section par sujet, comme la maquette de référence
- `foyer-detail-registre.png` : membres dans un tableau, avec des onglets par statut
- `foyer-detail-porte.png` : demande en attente hors de la feuille, membres et informations sur deux colonnes. Autres vues : `foyer-detail-porte-membre.png`, `foyer-detail-porte-seul.png`, `foyer-detail-porte-mobile.png`
- `foyer-detail-mixte.png` (demandée le 2026-12-27) : carte d'en-tête de `02-foyer-detail.png` (nom, badges, bouton « Modifier »), puis le contenu de `foyer-detail-porte.png`. Vue mobile : `foyer-detail-mixte-mobile.png`

États d'une page (choisi le 2026-12-28), pour toutes les pages : chargement, erreur du serveur, élément introuvable et liste vide.
- `maquettes/etats-concept-feuille.png` : **retenu**, message centré dans une feuille blanche
- Une image par état : `maquettes/etats-erreur.png`, `maquettes/etats-chargement.png`, `maquettes/etats-introuvable.png`, `maquettes/etats-vide.png`
- `maquettes/etats-concept-bandeau.png` : seul le chargement (squelette de la page) est retenu, pour une v2
- `maquettes/etats-concept-maison.png` : non retenu

Anciennes maquettes, à refaire dans ce style. Elles restent valables pour le contenu, pas pour la mise en page :
- `maquettes/01-foyers-liste.png` : liste des foyers, avec l'état vide
- `maquettes/02-foyer-detail.png` : remplacée par `foyer-detail.png`
- `maquettes/03-foyer-creation.png` : remplacée par `foyer-creation.png`
- `maquettes/04-foyer-modification.png` : formulaire de modification, avec les états d'erreur

Concepts non retenus : `maquettes/foyer-detail-concept-plaque.png`, `maquettes/foyer-detail-concept-boites.png`, `maquettes/foyer-detail-concept-facade.png`.

## Principes

- **Page** : en-tête blanc, fond `bg-slate-100`, contenu centré sur 1120px au maximum.
- **Titre** : le lien de retour, le titre et une phrase de contexte sont posés sur le fond, hors de la feuille. Le titre est le seul grand texte de la page.
- **Feuille** : une seule carte blanche à bordure fine par page. Un filet sépare les sections. Pas de carte dans une carte.
- **Section** : titre et aide à gauche (300px), contenu à droite.
- **Couleurs** : interface en noir, blanc et gris. La couleur est réservée aux statuts et aux erreurs.
- **Boutons** : action principale en `primary` (fond noir, texte blanc), action secondaire en contour. Les actions rares d'une ligne vont dans un menu « … ».
- **Statuts** : montrer seulement ce qui demande une action. Une demande en attente est sur fond orange clair, en haut de la liste, avec ses boutons. Un membre validé n'a pas de badge.
- **Rouge** : réservé aux erreurs et aux actions destructives.
- **Action bloquée** : expliquer la raison et proposer l'action qui débloque, au lieu d'un bouton grisé.

## Mesures

| Élément | Valeur |
| ------- | ------ |
| Titre de page | 44px, graisse 650 (34px sur mobile) |
| Phrase de contexte | 17px, gris (16px sur mobile) |
| Titre de section | 18px, graisse 650 |
| Texte | 15px, interligne 1.5 |
| Rayon | feuille 14px, bouton et champ 10px |
| Marge d'une section | 36px × 40px (26px × 20px sur mobile) |

## Règles

- Cibles cliquables ≥ 44px.
- Pages fluides : sous 760px, tout passe en une colonne et les boutons principaux prennent toute la largeur.
- Champs : le libellé est au-dessus du champ, l'erreur en dessous dit comment corriger.
