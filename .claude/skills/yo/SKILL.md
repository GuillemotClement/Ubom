---
name: yo
description: Brief de début de session sur Korrweb Dashboard. Lit la dernière entrée du journal de bord `.docs/journal/`, la croise avec la liste courte `TODO.md`, git, la todo et la roadmap de `.docs/todo/`, et GitHub (issues, PR, CI), puis résume où on en est, ce qui a bougé depuis et la prochaine action. À utiliser quand l'utilisateur tape `/yo` ou demande où il en était.
---

# /yo : brief de début de session

But : reprendre le travail en moins d'une minute de lecture. Lecture seule : ce skill ne modifie aucun fichier et rien sur GitHub.

## Procédure

1. **Dernière entrée du journal**
   - `ls .docs/journal/` : le dernier fichier par ordre alphabétique est la semaine la plus récente (format `AAAA-Www.md`).
   - Lire sa **première** entrée `## ` (la plus récente). Si le journal est vide ou absent, le dire et continuer avec git seul.
2. **Ce qui a bougé depuis**
   - `git log --oneline <dernier commit cité dans l'entrée>..HEAD` : commits faits **après** la dernière entrée (sans entrée de journal).
   - `git branch --show-current`, `git status --short` : branche et travail non commité.
   - Branche différente de celle de l'entrée : le signaler.
3. **`TODO.md`** (à la racine ; absent : le dire en une ligne et continuer)
   - Lire `## Prochaine session` et `## TODO du code`. Suivre les liens seulement pour préciser la prochaine action.
   - Comparer avec les commits et le diff de l'étape 2 : signaler les tâches qui semblent déjà faites.
   - Signaler les tâches ouvertes depuis plus de 14 jours.
   - Ne rien cocher : seul `/kenavo` met le fichier à jour.
4. **Où en est la feature**
   - `.docs/todo/roadmap.md`, le `README.md` de la feature citée dans l'entrée et le fichier de sa sous-tâche (`.docs/todo/<feature>/NN-<sousTache>.md`) : sous-tâche en cours, tâches suivantes.
5. **GitHub** (si `gh` répond ; sinon le dire en une ligne)
   - `gh pr list --state open --json number,title,headRefName,url` : PR ouverte pour la branche courante ?
   - `gh pr checks <n>` ou `gh run list --branch <branche> --limit 3 --json status,conclusion,name` : état de la CI.
   - `gh issue view <n> --json state,body` pour l'issue de la feature : étapes cochées depuis, issue fermée ?
   - Divergence entre l'issue et la todo : la signaler et renvoyer au skill `feature-todo` (ne rien corriger ici).

## Format du brief

```markdown
**Dernière session** · AAAA-MM-JJ · branche `<branche>` · <feature>
<2 ou 3 lignes : ce qui a été fait et la difficulté principale>

**Depuis**
- <commits sans entrée, issue cochée/fermée, CI en échec, PR mergée…> (ou « rien de nouveau »)

**En cours**
- <étape de la todo> · <travail non commité s'il y en a>

**Todo**
- <tâches de « Prochaine session », avec leur lien>
- <`TODO` du code : une ligne de résumé, avec les fichiers concernés>
- <tâches qui semblent faites, ou ouvertes depuis plus de 14 jours, s'il y en a>

**Prochaine action**
- <reprise de « Prochaine action » de l'entrée, mise à jour si quelque chose a bougé>

**Révision** : <une question courte sur une notion de la section « Appris » de l'entrée>
```

Règles :
- Ton sobre et factuel, 20 lignes maximum.
- La question de révision ne donne pas la réponse : attendre celle de l'utilisateur, puis la corriger ou la compléter (rôle de maître d'apprentissage, voir `AGENTS.md`).
- Signaler en tête, avec ⚠️, ce qui bloque : CI rouge, conflit, travail non commité sur une branche déjà mergée.
