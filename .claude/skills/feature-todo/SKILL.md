---
name: feature-todo
description: Suivi des features de Korrweb Dashboard entre les issues GitHub et les todos de `.docs/todo/` (un dossier par feature, un fichier par sous-tâche). À utiliser pour créer ou découper une issue, ajouter ou cocher des tâches d'une feature, mettre à jour la todo après une discussion de solution, changer l'ordre des features, ou synchroniser la roadmap et les todos avec l'état des issues GitHub.
---

# Suivi des features : issues GitHub ↔ `.docs/todo/`

## Principes

- **Une feature** = un ensemble de tâches au service d'un même but. Pas forcément une fonctionnalité métier : l'outillage, l'infra ou un nettoyage sont aussi des features.
- **L'issue GitHub fait foi pour les grandes étapes** : c'est l'utilisateur qui les coche dans l'issue quand elles sont finies. La feature est terminée quand la PR est mergée et l'issue fermée.
- **Une sous-tâche = une issue = une PR**, un seul côté (API ou front), dans son propre fichier. Le `README.md` de la feature donne l'ordre, l'état et les décisions.
- **Les tâches terminées sont cochées et déplacées dans la section `## Réalisé`, en bas du fichier ; jamais supprimées.** Le haut du fichier ne montre que le travail restant. Une sous-tâche terminée part dans `done/`.
- **La todo suit le code** : elle est mise à jour d'après ce que le code, les tests et les outils prouvent (procédure E), pas seulement d'après ce qui a été dit.
- **Jamais de modification sur GitHub sans validation explicite** (création, édition du corps, case cochée, fermeture). Toujours montrer le brouillon d'abord.
- En cas de **divergence** entre l'issue et le fichier : ne rien trancher seul, poser la question (voir « Divergences »).

## Arborescence

```
.docs/todo/
├── roadmap.md              # ordre des features et de leurs sous-tâches, backlog
├── <feature>/              # un dossier par feature, nom en minuscules (ex. auth, projets, chore)
│   ├── README.md           # but, issue parente, sous-tâches (ordre + état), décisions, conventions
│   ├── NN-<sousTache>-api.md   # une sous-tâche = une issue = une PR, un seul côté (ex. 01-signIn-api.md)
│   ├── NN-<sousTache>-front.md
│   └── done/               # sous-tâches terminées (PR mergée, issue fermée)
└── done/<feature>/         # feature entièrement terminée : le dossier entier y est déplacé
```

- Nom d'une sous-tâche : numéro sur deux chiffres = **sa position dans le tableau du README**, puis `camelCase` + suffixe de côté (`-api`, `-front`), ex. `01-signIn-api.md`, `05-session-front.md`. Sans suffixe seulement si elle n'a pas de côté (ex. `chore/03-vitrine.md`).
- L'ordre change dans le README → renommer les fichiers concernés (`git mv`) et mettre à jour tous les liens (README, roadmap, autres sous-tâches, `AGENTS.md`) dans le même commit. Une nouvelle sous-tâche insérée décale les numéros suivants.
- Une sous-tâche déplacée dans `done/` garde son numéro (il dit dans quel ordre elle a été faite) ; le numéro peut alors réapparaître dans le dossier actif : c'est voulu.
- `chore/` regroupe ce qui n'est pas une feature produit (outillage, infra de dev, suivi, vitrine).
- Une issue qui couvre API **et** front se scinde en deux fichiers au moment de la cadrer.

## Format d'un README de feature

```markdown
# <Feature>

- **Issue parente** : [#6](…) (ou « — ») · **Dépend de** : …
- **But** : une phrase.

## Sous-tâches

| #   | Sous-tâche                  | Côté | Issue   | État        | Dépend de |
| --- | --------------------------- | ---- | ------- | ----------- | --------- |
| 1   | [signIn-api](01-signIn-api.md) | API  | à créer | 🚧 En cours | —         |

## Décisions

- Décidé (AAAA-MM-JJ) : … et pourquoi.

## Conventions de test   (facultatif)
```

- Le README est la **seule** source de l'état d'une sous-tâche (la roadmap ne le répète pas).
- Les décisions transverses à la feature vivent ici, pas dans les sous-tâches.
- Décisions **à prendre** avant de démarrer (cases à cocher) et prérequis : ici aussi.

## Format d'un fichier de sous-tâche (minimal)

```markdown
# <Feature> - <sousTache>

Contexte en 1 à 3 lignes : le problème, ce qu'on veut obtenir.

- **Issue** : #n (ou « à créer ») · **Dépend de** : … · **Feature** : [<Feature>](README.md)

## Tâches

- [ ] 🔴 Tâche détaillée (fichier, méthode, piège à éviter…)
### <Groupe facultatif>
### TODO du code   (si le code contient des `TODO`, voir procédure E)
#### `Composant.tsx`
- [ ] Texte du `TODO`, reformulé clairement → [NN](NN-<sousTache>-front.md) si une autre sous-tâche porte le travail

## Tests

### Unitaire – `Classe.methode()` (`fichier.spec.ts`)
- [ ] ✅ happy path
- [ ] ⚠️ cas limite
### Intégration – … / E2E – … / Vérification manuelle

## Ordre d'implémentation (TDD outside-in)   (facultatif)

| #   | Couche | État | Fichier de test | Reste à faire |

## Réalisé

- [x] Tâche terminée (`abc1234`)
```

Règles :
- Une tâche terminée **quitte** `## Tâches` / `## Tests` et va dans `## Réalisé`, cochée, avec le hash court du commit (`non commité` sinon). Groupes facultatifs (`### Code`, `### Tests`) si la liste est longue.
- Une section vide s'écrit « — », elle ne disparaît pas.
- Une tâche cochée que le code contredit (régression) **remonte** dans `## Tâches`, décochée, avec la cause.
- Priorités facultatives : 🔴 bloquant · 🟠 important · 🟡 qualité. Tests : ✅ happy path · ⚠️ cas limite.
- Le tableau d'ordre TDD n'est utile que pour une sous-tâche qui traverse plusieurs couches.
- Sous-tâche terminée (PR mergée) : `git mv` dans `<feature>/done/`, liens mis à jour, ✅ dans le README.

## Format de `roadmap.md`

1. Tableau des **features** dans l'ordre : lien vers le README, issue parente, état, dépendances.
2. Liste des **sous-tâches** par feature, dans l'ordre, avec un lien et l'issue, **sans état** (il est dans le README).
3. Sections « À cadrer », « Backlog », « Terminées » (avec la date de fermeture).

États : `📋 À faire` · `🚧 En cours` · `✅ Terminée` · `⏸️ En pause`.

## Format d'une issue

**Titre** : `type/sujet`, selon la [convention](../../../.docs/nommage-branches-issues.md), ex. `refactor/component-naming`. La branche reprend ce nom avec le numéro de l'issue : `refactor/34-component-naming`. Une issue parente porte seulement le nom du domaine (`Foyer`).

La première phrase de `## Contexte` dit le but en français clair, car le titre est court et en anglais.

Seule la section `## Étapes` de l'issue contient des cases à cocher : une case par grande étape, sans sous-tâche.

```markdown
## Contexte
## Étapes
- [ ] 1. <Étape A>
- [ ] 2. <Étape B>
## Tests
### Backend
### Frontend
## Hors périmètre
## Critères d'acceptation
```

La section **Tests** est obligatoire (règle de `AGENTS.md`) : tests automatisés front et back, happy path et cas limites. Elle s'écrit en liste simple, sans cases : leur suivi se fait dans le fichier de todo.

Lien vers la todo, en bas de l'issue : `Todo détaillée : .docs/todo/<feature>/NN-<sousTache>.md`.

## Procédures

### A. Créer une issue

1. Lire `roadmap.md`, le `README.md` de la feature et le fichier de la sous-tâche s'ils existent.
2. Rédiger le brouillon de l'issue au format ci-dessus, titre compris.
3. **Poser des questions** pour rendre l'issue explicite (périmètre, cas limites, décisions à prendre), puis **afficher le brouillon** à l'utilisateur, avec le titre.
4. Après validation seulement : `gh issue create --title "…" --body-file <fichier>` (fichier temporaire dans le scratchpad).
5. Créer ou compléter `.docs/todo/<feature>/NN-<sousTache>.md` (format minimal, numéro = position dans le README) : tâches détaillées, tests en cases à cocher ; ajouter la ligne de la sous-tâche dans le README de la feature.
6. Mettre à jour `roadmap.md` : position, issue, dépendances. Si l'ordre n'est pas évident, demander où placer la feature ou la sous-tâche.
7. Donner le nom de la branche, avec le numéro reçu de GitHub, et la commande pour la créer depuis `dev`. Ne pas créer la branche sans demande.

### B. Mettre à jour la todo après une discussion

Quand une solution est discutée (règle de `AGENTS.md`) : ajouter les tâches dans le fichier de la sous-tâche concernée, et la décision dans le README de la feature. Si elles ne rentrent dans aucune sous-tâche existante, **demander** s'il faut en créer une (et donc une issue) plutôt que d'en inventer une.

### C. Synchroniser

Sur demande (« synchronise la roadmap », « mets à jour l'état des issues ») ou avant de modifier une feature :

```bash
gh issue list --state all --limit 100 --json number,title,state,closedAt,url
gh issue view <n> --json number,title,state,body,url
```

Pour chaque sous-tâche qui a une issue :
1. Lire les cases de la section `## Étapes` de l'issue.
2. Comparer avec le fichier de la sous-tâche : chaque étape de l'issue doit correspondre à une tâche (ou à un `### groupe`) de `## Tâches` ou de `## Réalisé`.
3. Reporter dans le fichier ce que l'issue dit (GitHub fait foi), puis l'état dans le README de la feature (issue fermée → ✅, fichier déplacé dans `done/`) et la date de synchro de la roadmap.
4. Lister les issues ouvertes absentes de la roadmap.
5. Faire un **compte rendu** : ce qui a changé, et les divergences en questions.

### D. Divergences : poser la question

| Situation | Question à poser |
|---|---|
| Étape cochée dans l'issue, sous-tâches non cochées dans le fichier | « Les sous-tâches X, Y sont-elles faites, abandonnées ou à reporter ? » |
| Toutes les sous-tâches cochées, étape non cochée dans l'issue | « L'étape N semble finie : tu la coches dans l'issue ? » (ne jamais cocher soi-même) |
| Étape présente d'un seul côté, ou libellé / ordre différent | « Je l'ajoute à l'issue, je la retire du fichier, ou je renomme ? » |
| Issue fermée avec des sous-tâches ouvertes | « Ces sous-tâches partent dans une nouvelle issue, dans le backlog, ou sont abandonnées ? » |
| Issue ouverte absente de la roadmap | « Dans quelle feature, à quelle position ? Je crée son fichier de sous-tâche ? » |
| Issue sans section `## Étapes` (ancien format) | Proposer les étapes déduites de ses sections, et le nouveau corps d'issue en brouillon. |

### E. Mettre à jour depuis le code (automatique)

À lancer **sans attendre de demande** : à chaque `/kenavo`, après avoir implémenté ou vu passer une modification de code sur la feature, et sur demande (« mets à jour la todo »). Le fichier est modifié directement, puis un compte rendu est affiché.

1. **Identifier la sous-tâche** : fichier cité dans la dernière entrée du journal, ou sous-tâche « 🚧 En cours » du README de la feature.
2. **Relever l'état des outils** (dans `api/` ou `front/` selon la feature) : `pnpm typecheck`, `pnpm lint`, `pnpm test` ; `test:int` et `test:e2e` seulement si la feature les touche et que la base de test est disponible (sinon : « non relancé »). Reporter le résultat dans le compte rendu (pas dans le fichier).
3. **Chercher une preuve pour chaque tâche ouverte** : lecture du code (`grep`, fichier cité), présence et contenu du test attendu, erreur `tsc` / lint disparue, `git log` / `git diff`.
4. **Relever les `TODO` du code** de la sous-tâche en cours :
   - Chercher `TODO` et `FIXME` (`grep -rnE "TODO|FIXME"`) dans la page ou le module de la sous-tâche, et dans les fichiers du projet qu'il importe, à tous les niveaux (composants enfants, composants partagés, schémas, hooks). Exclure `components/ui/` et les fichiers sans rapport. Inclure les blocs de commentaires en bas de fichier.
   - Reporter chaque `TODO` dans `### TODO du code`, à la fin de `## Tâches`, groupé par fichier : une case par action, reformulée clairement, sans numéro de ligne (il change).
   - Un `TODO` qui demande de tester (« tester… ») est un test automatisé à écrire en TDD : le mettre dans `## Tests`, pas dans `### TODO du code`, avec le happy path (✅) et les cas limites (⚠️).
   - Ne pas créer de doublon : comparer d'abord avec les tâches existantes, ouvertes ou réalisées. Regrouper les `TODO` identiques.
   - Travail déjà porté par une autre sous-tâche → garder la case et ajouter le lien `→ [NN](…)`.
   - Un `TODO` disparu du code n'est pas une preuve : vérifier que le travail est fait avant de cocher (étape 5). S'il est abandonné ou introuvable, poser la question.
   - Ne jamais modifier ni supprimer les commentaires du code.
5. **Classer** :

   | Constat | Action |
   |---|---|
   | Preuve que c'est fait | Cocher, déplacer dans `## Réalisé` avec le hash court du commit (`non commité` si c'est seulement dans le diff) |
   | Fait en partie | Déplacer la partie faite, reformuler la tâche restante |
   | Fait autrement que prévu | Déplacer en réalisé et noter l'écart (ex. « `expect.any(Date)` au lieu des fake timers ») |
   | Tâche cochée contredite par le code | Décocher, remonter dans `## Tâches`, noter la cause (commit) |
   | Aucune preuve dans un sens ou dans l'autre | Ne rien changer, poser la question dans le compte rendu |

6. **Mettre à jour** le tableau d'ordre TDD du fichier et l'état de la sous-tâche dans le README de la feature ; si tout est réalisé, appliquer la procédure D (« tu la coches dans l'issue ? »). Ne jamais toucher à GitHub.
7. **Compte rendu** court : `TODO` du code ajoutés, déplacé en réalisé, remonté (régression), reformulé, questions ouvertes.

## À ne pas faire

- Cocher, éditer ou fermer une issue sans validation.
- Renommer une issue existante pour suivre la convention, sauf demande explicite : elle s'applique aux nouvelles issues.
- Supprimer une tâche cochée (elle se déplace dans `## Réalisé`).
- Cocher une tâche sans preuve dans le code, les tests ou les outils.
- Recopier le détail des sous-tâches dans l'issue.
- Créer un dossier ou un fichier de todo pour une idée non cadrée : elle reste dans la section « À cadrer » de la roadmap.
- Écrire l'état d'une sous-tâche ailleurs que dans le README de sa feature.
