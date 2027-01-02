# Foyer

- **Issue parente** : [#17](https://github.com/GuillemotClement/Ubom/issues/17) · **Dépend de** : [Chore](../chore/README.md) (CI)
- **But** : créer, rejoindre, gérer et supprimer un foyer.
- **Spec** : [detail.md](../../specs/foyer/detail.md) · **Ancienne todo** : [todo.md](todo.md), à trier

## Sous-tâches

| # | Sous-tâche | Côté | Issue | État | Dépend de |
| --- | --- | --- | --- | --- | --- |
| 1 | [creation-api](01-creation-api.md) | API | [#28](https://github.com/GuillemotClement/Ubom/issues/28) | 📋 À faire | — |
| 2 | [principal-api](done/02-principal-api.md) | API | [#19](https://github.com/GuillemotClement/Ubom/issues/19) | ✅ Terminée | — |
| 3 | [principal-front](done/03-principal-front.md) | Front | [#19](https://github.com/GuillemotClement/Ubom/issues/19) | ✅ Terminée | 2 |
| 4 | [demande-api](04-demande-api.md) | API | [#29](https://github.com/GuillemotClement/Ubom/issues/29) | 📋 À faire | — |
| 5 | [rejoindre-front](05-rejoindre-front.md) | Front | [#30](https://github.com/GuillemotClement/Ubom/issues/30) | 📋 À faire | 4 |
| 6 | [demandesEnAttente-api](06-demandesEnAttente-api.md) | API | [#22](https://github.com/GuillemotClement/Ubom/issues/22) | 📋 À faire | 4 |
| 7 | [detail-front](07-detail-front.md) | Front | [#32](https://github.com/GuillemotClement/Ubom/issues/32) | 🚧 En cours | 6, 22 |
| 8 | [demandesEnAttente-front](08-demandesEnAttente-front.md) | Front | [#22](https://github.com/GuillemotClement/Ubom/issues/22) | 📋 À faire | 6, 7 |
| 9 | [role-api](09-role-api.md) | API | [#20](https://github.com/GuillemotClement/Ubom/issues/20) | 📋 À faire | 6 |
| 10 | [role-front](10-role-front.md) | Front | [#20](https://github.com/GuillemotClement/Ubom/issues/20) | 📋 À faire | 7, 8, 9 |
| 11 | [departs-api](11-departs-api.md) | API | [#31](https://github.com/GuillemotClement/Ubom/issues/31) | 📋 À faire | 6 |
| 12 | [departs-front](12-departs-front.md) | Front | [#31](https://github.com/GuillemotClement/Ubom/issues/31) | 📋 À faire | 8, 11 |
| 13 | [filtres-front](13-filtres-front.md) | Front | [#23](https://github.com/GuillemotClement/Ubom/issues/23) | 📋 À faire | 7 |
| 14 | [edition-api](14-edition-api.md) | API | [#21](https://github.com/GuillemotClement/Ubom/issues/21) | 📋 À faire | — |
| 15 | [edition-front](15-edition-front.md) | Front | [#21](https://github.com/GuillemotClement/Ubom/issues/21) | 📋 À faire | 14 |
| 16 | [suppression-api](16-suppression-api.md) | API | [#18](https://github.com/GuillemotClement/Ubom/issues/18) | 📋 À faire | — |
| 17 | [suppression-front](17-suppression-front.md) | Front | [#18](https://github.com/GuillemotClement/Ubom/issues/18) | 📋 À faire | 16 |
| 18 | [liste-api](18-liste-api.md) | API | [#33](https://github.com/GuillemotClement/Ubom/issues/33) | 📋 À faire | — |
| 19 | [liste-front](19-liste-front.md) | Front | [#33](https://github.com/GuillemotClement/Ubom/issues/33) | 📋 À faire | 18 |
| 20 | [finitions-api](20-finitions-api.md) | API | [#35](https://github.com/GuillemotClement/Ubom/issues/35) | 📋 À faire | 2 |
| 21 | [finitions-front](21-finitions-front.md) | Front | [#35](https://github.com/GuillemotClement/Ubom/issues/35) | 📋 À faire | 3 |
| 22 | [erreur-front](22-erreur-front.md) | Front | [#38](https://github.com/GuillemotClement/Ubom/issues/38) | 📋 À faire | — |
| 23 | [chargement-front](23-chargement-front.md) | Front | [#39](https://github.com/GuillemotClement/Ubom/issues/39) | 📋 À faire | 22 |
| 24 | [introuvable-front](24-introuvable-front.md) | Front | [#40](https://github.com/GuillemotClement/Ubom/issues/40) | 📋 À faire | 22 |
| 25 | [listeVide-front](25-listeVide-front.md) | Front | [#41](https://github.com/GuillemotClement/Ubom/issues/41), [#44](https://github.com/GuillemotClement/Ubom/issues/44), [#45](https://github.com/GuillemotClement/Ubom/issues/45) | 📋 À faire | 22 |

États : 📋 À faire · 🚧 En cours · ✅ Terminée · ⏸️ En pause.

## Décisions

- Décidé (2026-12-23) : seul le propriétaire modifie ou supprime le foyer.
- Décidé (2026-12-23) : « Supprimer » est possible seulement si le propriétaire est le seul membre validé. Sinon, il désigne un successeur, puis quitte le foyer (#31).
- ~~Décidé (2026-12-23) : une personne refusée peut redemander. La même ligne repasse à « En attente ».~~ Remplacé le 2027-01-02.
- Décidé (2026-12-23) : un non-membre ne voit pas l'e-mail du propriétaire.
- Décidé (2026-12-23) : « Mes foyers » affiche les demandes en attente, avec un badge et sans accès au détail.
- Décidé (2026-12-23) : la page détail suit la maquette « porte ».
- Décidé (2026-12-26) : un index unique partiel garantit un seul foyer principal par utilisateur. Deux changements simultanés : la requête perdante reçoit 409.
- Décidé (2026-12-26) : le premier foyer créé par un utilisateur devient automatiquement principal.
- Décidé (2026-12-26) : les finitions non bloquantes d'une feature livrée vont dans #35. Une feature à faire garde ses tests dans sa propre issue. À finir avant d'afficher le foyer principal sur la page d'accueil.
- Décidé (2026-12-28) : chaque état de page (erreur, chargement, introuvable, liste vide) a son issue (#38 à #41). La maquette « feuille » s'applique à toutes les pages.
- Décidé (2026-12-29) : le propriétaire a toujours le rôle « Administrateur ». Pour les droits d'un administrateur, vérifier le rôle suffit.
- Décidé (2026-12-29) : une demande en attente garde le rôle « Membre » en base. Le statut fait foi : un rôle ne donne aucun droit sans le statut « Valider ». Un rôle vide (`null`) est écarté : migration et `null` à gérer partout.
- Décidé (2026-12-30) : #32 se limite à la refacto de la page détail en composants, sans changer son comportement. Les fonctionnalités (filtres, actions sur les membres, suppression…) se font ensuite, chacune dans son issue.
- Décidé (2027-01-02) : les rôles et les statuts d'un membre sont des enums PostgreSQL, pas des tables. Les valeurs sont déjà fixées dans le code, et il n'y a plus de données de référence à insérer.
- Décidé (2027-01-02) : une personne refusée ne peut pas redemander (409). Seul un administrateur du foyer pourra autoriser une nouvelle demande : feature dans le [backlog](../roadmap.md#backlog), à confirmer.

## À décider

- [ ] Quelles données de l'ancien propriétaire faut-il effacer après son départ ?
