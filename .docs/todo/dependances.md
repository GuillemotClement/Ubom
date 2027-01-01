# Dépendances

Une sous-tâche se fait après celle qui est au-dessus d'elle. Les sous-tâches au premier niveau, sans « aussi », peuvent démarrer.

- « aussi : NN » : autre dépendance, placée ailleurs dans l'arbre.
- Source : colonne « Dépend de » du `README.md` de chaque feature.
- Sous-tâche finie : cocher sa case. Au prochain `/kenavo`, le skill met à jour le README, déplace le fichier dans `done/` et retire la ligne.
- Format et mise à jour : skill `feature-todo`.

## Entre features

- [Chore](chore/README.md)
  - [Auth](auth/README.md) (après [chore/01](chore/01-dev-au-vert.md))
  - [Foyer](foyer/README.md)

## [Chore](chore/README.md)

- [ ] [01 dev-au-vert](chore/01-dev-au-vert.md) · à créer (aussi : [auth/01](auth/01-signIn-api.md))
- [ ] [02 infra-docker-dev](chore/02-infra-docker-dev.md) · à créer
- [ ] [03 vitrine](chore/03-vitrine.md) · à créer
- [x] [06 nommageComposants-front](chore/06-nommageComposants-front.md) · [#34](https://github.com/GuillemotClement/Ubom/issues/34)

## [Foyer](foyer/README.md)

- [ ] [01 creation-api](foyer/01-creation-api.md) · [#28](https://github.com/GuillemotClement/Ubom/issues/28)
- [ ] [04 demande-api](foyer/04-demande-api.md) · [#29](https://github.com/GuillemotClement/Ubom/issues/29)
  - [ ] [05 rejoindre-front](foyer/05-rejoindre-front.md) · [#30](https://github.com/GuillemotClement/Ubom/issues/30)
  - [ ] [06 demandesEnAttente-api](foyer/06-demandesEnAttente-api.md) · [#22](https://github.com/GuillemotClement/Ubom/issues/22)
    - [ ] [07 detail-front](foyer/07-detail-front.md) · [#32](https://github.com/GuillemotClement/Ubom/issues/32) (aussi : [22](foyer/22-erreur-front.md))
      - [ ] [08 demandesEnAttente-front](foyer/08-demandesEnAttente-front.md) · [#22](https://github.com/GuillemotClement/Ubom/issues/22)
        - [ ] [10 role-front](foyer/10-role-front.md) · [#20](https://github.com/GuillemotClement/Ubom/issues/20) (aussi : [09](foyer/09-role-api.md))
        - [ ] [12 departs-front](foyer/12-departs-front.md) · [#31](https://github.com/GuillemotClement/Ubom/issues/31) (aussi : [11](foyer/11-departs-api.md))
      - [ ] [13 filtres-front](foyer/13-filtres-front.md) · [#23](https://github.com/GuillemotClement/Ubom/issues/23)
    - [ ] [09 role-api](foyer/09-role-api.md) · [#20](https://github.com/GuillemotClement/Ubom/issues/20)
    - [ ] [11 departs-api](foyer/11-departs-api.md) · [#31](https://github.com/GuillemotClement/Ubom/issues/31)
- [ ] [14 edition-api](foyer/14-edition-api.md) · [#21](https://github.com/GuillemotClement/Ubom/issues/21)
  - [ ] [15 edition-front](foyer/15-edition-front.md) · [#21](https://github.com/GuillemotClement/Ubom/issues/21)
- [ ] [16 suppression-api](foyer/16-suppression-api.md) · [#18](https://github.com/GuillemotClement/Ubom/issues/18)
  - [ ] [17 suppression-front](foyer/17-suppression-front.md) · [#18](https://github.com/GuillemotClement/Ubom/issues/18)
- [ ] [18 liste-api](foyer/18-liste-api.md) · [#33](https://github.com/GuillemotClement/Ubom/issues/33)
  - [ ] [19 liste-front](foyer/19-liste-front.md) · [#33](https://github.com/GuillemotClement/Ubom/issues/33)
- [ ] [20 finitions-api](foyer/20-finitions-api.md) · [#35](https://github.com/GuillemotClement/Ubom/issues/35)
- [ ] [21 finitions-front](foyer/21-finitions-front.md) · [#35](https://github.com/GuillemotClement/Ubom/issues/35)
- [x] [22 erreur-front](foyer/22-erreur-front.md) · [#38](https://github.com/GuillemotClement/Ubom/issues/38)
  - [ ] [23 chargement-front](foyer/23-chargement-front.md) · [#39](https://github.com/GuillemotClement/Ubom/issues/39)
  - [ ] [24 introuvable-front](foyer/24-introuvable-front.md) · [#40](https://github.com/GuillemotClement/Ubom/issues/40)
  - [ ] [25 listeVide-front](foyer/25-listeVide-front.md) · [#41](https://github.com/GuillemotClement/Ubom/issues/41), [#44](https://github.com/GuillemotClement/Ubom/issues/44), [#45](https://github.com/GuillemotClement/Ubom/issues/45)

## [Auth](auth/README.md)

Les numéros d'issue viennent de l'ancien dépôt, Korrweb-Dashboard.

- [ ] [01 signIn-api](auth/01-signIn-api.md) · à créer
  - [ ] [02 refresh-api](auth/02-refresh-api.md) · à créer
    - [ ] [05 session-front](auth/05-session-front.md) · à créer (aussi : [03](auth/03-logout-api.md))
  - [ ] [03 logout-api](auth/03-logout-api.md) · à créer
  - [ ] [04 register-api](auth/04-register-api.md) · à créer
    - [ ] [06 securite-api](auth/06-securite-api.md) · [Korrweb #6](https://github.com/GuillemotClement/Korrweb-Dashboard/issues/6) (aussi : [02](auth/02-refresh-api.md), [03](auth/03-logout-api.md))
    - [ ] [07 conception-api](auth/07-conception-api.md) · à créer (aussi : [02](auth/02-refresh-api.md), [03](auth/03-logout-api.md))
    - [ ] [08 usage-perso-api](auth/08-usage-perso-api.md) · [Korrweb #7](https://github.com/GuillemotClement/Korrweb-Dashboard/issues/7)
