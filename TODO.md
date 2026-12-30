# Todo

Mise à jour : 2026-12-30

## Prochaine session

- [ ] Compteur : de nouveau seulement les membres validés → [07-detail-front](.docs/todo/foyer/07-detail-front.md) (2026-12-30)
- [ ] Extraire `HubMemberRow`, avec une `key` sur chaque ligne → [07-detail-front](.docs/todo/foyer/07-detail-front.md) (2026-12-30)
- [ ] Extraire `HubInvitation`, l'adresse et `HubDangerZone` → [07-detail-front](.docs/todo/foyer/07-detail-front.md) (2026-12-30)
- [ ] `FilterSelect` : `aria-label={label}` → [07-detail-front](.docs/todo/foyer/07-detail-front.md) (2026-12-30)
- [ ] `HubHeaderDetail` : importer `Link` depuis `react-router` → [07-detail-front](.docs/todo/foyer/07-detail-front.md) (2026-12-30)

## TODO du code

- [ ] `HubDetailPage.tsx` : accepter ou refuser une demande, états de la page, cadres et adresse à extraire, conditions du bloc « Supprimer le foyer » → [07-detail-front](.docs/todo/foyer/07-detail-front.md) (2026-12-30)
- [ ] `HubMemberList.tsx` : filtrage, composants de ligne et de menu, propriétaire et date d'ajout, conditions du menu « … » → [07-detail-front](.docs/todo/foyer/07-detail-front.md) (2026-12-30)
- [ ] `HubHeaderDetail.tsx` : bouton « Modifier » en erreur, lien à ajouter → [07-detail-front](.docs/todo/foyer/07-detail-front.md) (2026-12-30)

## Plus tard

- [ ] Filtrer la liste des membres par statut et par rôle, en TDD → [13-filtres-front](.docs/todo/foyer/13-filtres-front.md) (2026-12-30)
- [ ] Écrire les tests des conditions d'affichage restantes → [07-detail-front](.docs/todo/foyer/07-detail-front.md) (2026-12-30)
- [ ] Trier l'ancien `.docs/todo/foyer/todo.md` : répartir ses tâches ouvertes dans les sous-tâches (2026-12-30)

## Fait

- [x] Extraire `HubMemberList` et ses filtres (2026-12-30, `2dc56ff`)
- [x] Afficher le bloc des demandes selon `hub.role`, sans `userIsAdmin` (2026-12-30, `e43bc53`)
