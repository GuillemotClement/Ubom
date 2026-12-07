# Korrweb Dashboard

Application de gestion de l'entreprise Korrweb : un tableau de bord personnel, exposé sur Internet, pour piloter l'activité au quotidien.

## Fonctionnalités

| Fonctionnalité               | Description                                                                                                                  | État                             |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| Authentification             | Connexion par cookies HTTP-only (access token JWT + refresh token en base), guard global, limitation du nombre de tentatives | ✅ En place (finitions en cours) |
| Projets & tâches             | Gérer ses projets (nom, description, statut, échéance) et leurs tâches, en vue tableau ou liste                              | 🚧 Prévu                         |
| Console d'admin de l'emailer | Piloter le service d'envoi d'emails partagé entre mes projets : clés API, historique et statuts des emails, logs             | 🚧 Prévu                         |

L'application a un seul utilisateur : l'inscription publique sera fermée avant la mise en ligne.

## Stack technique

| Partie   | Technologies                                                         |
| -------- | -------------------------------------------------------------------- |
| Frontend | Angular 22 (composants standalone, signals), PrimeNG, Tailwind CSS 4 |
| Backend  | NestJS 12, Drizzle ORM, PostgreSQL 18, Passport (JWT)                |
| Tests    | Vitest (unitaires, intégration et E2E), développement en TDD         |
| Qualité  | Prettier, oxlint (API), angular-eslint (front), Husky + lint-staged  |
| CI       | GitHub Actions (un workflow par projet)                              |

## Structure du dépôt

Le dépôt contient deux projets pnpm indépendants (chacun a son propre `package.json` et son propre lockfile) :

- `api/` : backend NestJS
- `frontend/` : application Angular

Le `package.json` à la racine ne sert qu'à l'outillage Git (Husky, lint-staged et commitlint).

## Installation sur une nouvelle machine

Prérequis : Node.js (version indiquée dans `api/.nvmrc` et `frontend/.nvmrc`) et pnpm.

```bash
git clone https://github.com/GuillemotClement/Korrweb-Dashboard
cd Korrweb-Dashboard

# 1. Outillage Git : installe Husky et active les hooks (script `prepare`)
pnpm install

# 2. Dépendances de chaque projet (les hooks utilisent leurs outils)
pnpm --dir api install
pnpm --dir frontend install
```

L'étape 1 est indispensable : sans `pnpm install` à la racine, les hooks Git ne sont pas installés et aucune vérification n'est faite au commit.

Pour vérifier que les hooks sont actifs :

```bash
git config core.hooksPath   # doit afficher .husky/_
```

## Hooks Git (Husky, lint-staged, commitlint)

| Commande     | Hook         | Vérifie                                                      |
| ------------ | ------------ | ------------------------------------------------------------ |
| `git commit` | `pre-commit` | format, lint et types des fichiers indexés (lint-staged)     |
| `git commit` | `commit-msg` | message au format Conventional Commits (commitlint)          |
| `git push`   | `pre-push`   | tests unitaires des projets modifiés par les commits poussés |

### `pre-commit`

Le hook `pre-commit` vérifie **uniquement les fichiers indexés** (`git add`) du commit. Chaque projet a sa propre configuration lint-staged, appliquée aux fichiers de son dossier :

| Projet | Config                            | Fichiers         | Vérifications                                               |
| ------ | --------------------------------- | ---------------- | ----------------------------------------------------------- |
| API    | `api/lint-staged.config.mjs`      | `*.ts`           | oxlint (`--type-aware --fix`), Prettier                     |
| Front  | `frontend/lint-staged.config.mjs` | `*.ts`, `*.html` | ESLint (`--fix`), Prettier, typecheck des templates (`ngc`) |
| Front  | `frontend/lint-staged.config.mjs` | `*.css`          | Prettier                                                    |

Si une vérification échoue, le commit est annulé et les fichiers sont remis dans leur état d'origine.

### `commit-msg`

Le message doit suivre [Conventional Commits](https://www.conventionalcommits.org/fr/) : `type(scope): sujet`, scopes libres (config : `commitlint.config.js`).

```text
feat(auth): add refresh token rotation   ✅
chore(agent): add skills                 ✅
ajout du login                           ❌ type manquant
agent: add skills                        ❌ type inconnu
```

Tester un message sans commiter :

```bash
echo "feat(auth): add login" | pnpm exec commitlint
```

### `pre-push`

Avant chaque `git push`, le hook `.husky/pre-push` regarde les fichiers modifiés par les commits poussés et lance `pnpm test` (tests unitaires) dans `api/`, dans `frontend/`, ou dans les deux. Pour une nouvelle branche, la comparaison se fait avec `origin/dev`. Les tests d'intégration et E2E (Docker) ne tournent qu'en CI.

Tester le hook sans rien envoyer :

```bash
git push --dry-run
```

### Contourner les hooks

> ⚠️ **Contournement temporaire** : les tests unitaires de l'API sont rouges tant que `dev` n'est pas remis au vert (voir `.docs/todo/chore/01-dev-au-vert.md`). En attendant, pousser sans le `pre-push` :
>
> ```bash
> git push --no-verify
> ```
>
> À ne plus utiliser une fois `dev` au vert.

| But                                               | Commande                                   |
| ------------------------------------------------- | ------------------------------------------ |
| Pousser sans `pre-push`                           | `git push --no-verify`                     |
| Premier push d'une branche, sans hook             | `git push --no-verify -u origin <branche>` |
| Commiter sans `pre-commit` ni `commit-msg`        | `git commit --no-verify`                   |
| Désactiver tous les hooks Husky pour une commande | `HUSKY=0 git push`                         |

Les hooks sont un filet de sécurité local et se contournent : la CI (`.github/workflows/`) reste la vérification de référence, sur tout le projet.

## Documentation et suivi des features

```
.docs/
├── todo/
│   ├── roadmap.md        # ordre des features et de leurs sous-tâches, backlog
│   └── <feature>/        # un dossier par feature (auth, projets, emailer, chore)
│       ├── README.md     # but, issue parente, sous-tâches (ordre + état), décisions
│       ├── 01-signIn-api.md # une sous-tâche = une issue = une PR, numérotée dans l'ordre du README
│       └── done/         # sous-tâches terminées
├── journal/
│   └── AAAA-Www.md       # journal de bord, un fichier par semaine ISO (ex. 2026-W49.md)
├── workflow-tdd.md       # méthode TDD « double boucle » du backend
└── designs/              # maquettes
```

### Aide-mémoire des commandes Claude Code

| Commande        | Rôle                                                                                |
| --------------- | ----------------------------------------------------------------------------------- |
| `/yo`           | Brief de début de session (où on en est, ce qui a bougé, prochaine action)          |
| `/kenavo`       | Entrée de fin de session dans le journal de bord                                    |
| `/feature-todo` | Issues GitHub, todos par feature et roadmap (se déclenche aussi en langage naturel) |

Une session type : `/yo` → travail (todo mise à jour au fil de l'eau) → `/kenavo` → commit du code **et** du journal.

Règles de suivi :

- **L'issue GitHub fait foi pour les grandes étapes** (section `## Étapes` de l'issue, cochées à la main quand elles sont finies).
- **Le fichier de sous-tâche** (`.docs/todo/<feature>/<sousTache>.md`) détaille les tâches et les tests. Les tâches terminées sont cochées et déplacées dans `## Réalisé`, jamais supprimées.
- Une feature est terminée quand sa PR est mergée et son issue fermée.

### Commandes Claude Code (skill `feature-todo`)

Le skill [`.claude/skills/feature-todo/SKILL.md`](.claude/skills/feature-todo/SKILL.md) se déclenche tout seul à partir d'une demande en langage naturel, ou explicitement avec `/feature-todo`.

| Besoin                                                      | Exemple de demande                                       |
| ----------------------------------------------------------- | -------------------------------------------------------- |
| Créer une issue (brouillon montré et validé avant création) | « Crée l'issue pour la feature dev au vert »             |
| Synchroniser la roadmap et les todos avec GitHub            | « Synchronise la roadmap »                               |
| Voir où en est une feature                                  | « Où en est la feature outillage ? »                     |
| Ajouter des tâches après une discussion                     | « Ajoute ça dans la todo de projets-taches »             |
| Changer l'ordre des features                                | « Passe l'infra Docker avant l'auth #7 dans la roadmap » |
| Cadrer une idée (#16, #17, #18…)                            | « Cadrons la feature Facturation »                       |

Claude ne modifie jamais une issue GitHub (création, édition, case cochée, fermeture) sans validation. En cas de divergence entre une issue et sa todo, il pose la question au lieu de trancher.

### Journal de bord (skills `yo` et `kenavo`)

Chaque session de travail laisse une entrée dans `.docs/journal/`, la plus récente en haut du fichier de la semaine : ce qui a été fait, les difficultés et leur solution, les décisions, où on s'est arrêté et la prochaine action.

| Commande  | Quand            | Ce qu'elle fait                                                                                                                                                                          |
| --------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/yo`     | Début de session | Brief : dernière entrée du journal, commits et changements depuis, étape en cours de la todo, état GitHub (PR, CI, issue), prochaine action, et une question de révision. Lecture seule. |
| `/kenavo` | Fin de session   | Rédige l'entrée de la session, la montre pour validation, puis l'ajoute au journal. Une seule entrée par session. Ne commite pas.                                                        |
