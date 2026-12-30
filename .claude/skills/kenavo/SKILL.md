---
name: kenavo
description: Fin de session de travail sur Korrweb Dashboard. Rédige l'entrée de la session dans le journal de bord `.docs/journal/` (fait, difficultés, décisions, point d'arrêt, prochaine action, commits), met à jour la liste courte `TODO.md` à la racine (tâches ajoutées, terminées, `TODO` des fichiers de code modifiés), fait valider les deux, puis les écrit. À utiliser quand l'utilisateur tape `/kenavo` ou dit qu'il termine sa session.
---

# /kenavo : entrée de fin de session dans le journal de bord

Une seule entrée par session. Elle sert à reprendre plus tard avec `/yo` : elle doit dire **pourquoi** et **ce qui a coincé**, pas seulement **quoi** (git le dit déjà).

## Où écrire

- Dossier : `.docs/journal/` (versionné).
- Fichier : semaine ISO de la date du jour, `AAAA-Www.md`, obtenu avec `date +%G-W%V` (ex. `2026-W49.md`). Le tri alphabétique des fichiers est donc chronologique.
- Dans le fichier : entrées de la **plus récente à la plus ancienne**. La nouvelle entrée s'insère juste sous le titre du fichier.
- Fichier absent : le créer avec le titre `# Journal de bord · semaine AAAA-Www`, suivi d'une ligne vide.

## `TODO.md` : la liste courte

`TODO.md`, à la racine du dépôt, dit quoi faire ensuite en moins de 30 secondes de lecture. Chaque information a un seul emplacement :

| Fichier | Contenu |
| --- | --- |
| `TODO.md` | Une ligne par tâche, avec un lien vers le fichier qui donne le détail |
| `.docs/todo/<feature>/` | Le détail explicite des tâches et des tests |
| `.docs/journal/` | L'historique des sessions |

Format (fichier absent : le créer) :

```markdown
# Todo

Mise à jour : AAAA-MM-JJ

## Prochaine session

- [ ] Tâche courte → [07-detail-front](.docs/todo/foyer/07-detail-front.md) (AAAA-MM-JJ)

## TODO du code

- [ ] `Composant.tsx` : résumé des `TODO` du fichier → [07-detail-front](.docs/todo/foyer/07-detail-front.md) (AAAA-MM-JJ)

## Plus tard

- [ ] Tâche courte (AAAA-MM-JJ)

## Fait

- [x] Tâche courte (AAAA-MM-JJ, `abc1234`)
```

Règles :

- Une tâche ouverte porte sa date d'ajout. Une tâche faite porte sa date de fin et le hash court du commit, ou `non commité`.
- Une tâche de feature a toujours un lien vers sa sous-tâche. Le détail va dans la sous-tâche, jamais dans `TODO.md`.
- Une petite tâche sans feature n'a pas de lien : `TODO.md` est son seul emplacement.
- `## Prochaine session` : 5 tâches au maximum, dans l'ordre de réalisation. La première correspond à la « Prochaine action » du journal.
- `## TODO du code` : une ligne par fichier, et non une ligne par commentaire.
- `## Fait` : garder les 7 derniers jours, retirer le reste (le journal et `## Réalisé` le conservent).

## Procédure

1. **Rassembler les faits**
   - `date +%F` et `date +%G-W%V`.
   - Dernière entrée du journal (fichier de semaine le plus récent, première entrée `## `) : récupérer son dernier commit cité.
   - `git log --oneline <dernier commit cité>..HEAD` (toute la branche courante s'il n'y a pas encore d'entrée) : ce sont les commits de cette session, **y compris ceux faits hors de Claude**.
   - `git branch --show-current` et `git status --short` : travail non commité.
   - La sous-tâche en cours dans `.docs/todo/<feature>/` (fichiers modifiés pendant la session, ou sous-tâche « 🚧 En cours » du `README.md` de la feature).
2. **Mettre à jour la todo de la feature** d'après le code : skill `feature-todo`, procédure E, relevé des `TODO` du code compris (le fichier est modifié directement, sans attendre la validation du journal). Son compte rendu nourrit les sections « Fait » et « Arrêt » ; ses questions ouvertes sont posées avec le brouillon.
3. **Relever les `TODO` des fichiers modifiés pendant la session**, même hors de la sous-tâche en cours
   - Point de départ `<base>` : dernier commit cité dans le journal ; si la dernière entrée n'en cite aucun, `git log -1 --format=%h -- .docs/journal`.
   - Fichiers : `git diff --name-only --diff-filter=d <base> -- api front` (commités ou non) et `git ls-files --others --exclude-standard -- api front` (nouveaux). Exclure `components/ui/`.
   - Chercher `TODO` et `FIXME` dans ces fichiers (`grep -nE "TODO|FIXME"`), et lire les lignes voisines pour comprendre la demande.
   - Pour chaque `TODO` : vérifier d'abord que son détail existe dans une sous-tâche. S'il manque, l'ajouter selon l'étape 4 de la procédure E de `feature-todo`. S'il ne correspond à aucune sous-tâche, le mettre dans `## Plus tard` et demander où le ranger.
   - Résumer ensuite chaque fichier en une ligne pour `## TODO du code`.
   - `git diff <base>` montre aussi les `TODO` retirés : vérifier que le travail est fait avant de passer la tâche en « fait ».
   - Ne jamais modifier les commentaires du code.
4. **Relire la conversation** pour en tirer les difficultés, leur cause et leur solution, les décisions et leur raison, les questions restées ouvertes.
5. **Demande moi ce qui est prévu pour la suite** pour ajouter des éléments pour la prochaine session (quels features travailler, etc)
6. **Préparer la nouvelle version de `TODO.md`**
   - Terminer : passer dans `## Fait` chaque tâche prouvée par le code, un test ou un commit. Sans preuve, poser la question.
   - Ajouter : les tâches apparues pendant la session, la réponse à l'étape 5 et le relevé de l'étape 3, sans doublon.
   - Trier : une tâche ouverte depuis plus de 14 jours → demander s'il faut la garder, la reporter ou l'abandonner.
   - Nettoyer `## Fait` et mettre à jour la date en tête.
7. **Rédiger le brouillon** de l'entrée au format ci-dessous et le **montrer à l'utilisateur**, avec le nouveau `TODO.md`. Afficher les deux, et demander s'il veut corriger ou compléter, en particulier les difficultés vécues hors de la conversation.
8. **Après validation seulement** : insérer l'entrée en haut du fichier de la semaine et écrire `TODO.md`.
9. Ne pas commiter. Proposer à l'utilisateur d'inclure le journal, `TODO.md` et la todo de la feature dans son prochain commit (ex. `docs: journal de session`).

## Format d'une entrée

```markdown
## AAAA-MM-JJ · branche `<branche>` · <feature> (#<issue> ou « sans issue »)

**Fait**

- Ce qui a été réalisé, en phrases courtes, avec les fichiers clés.

**Difficultés**

- Le symptôme → la cause → la solution retenue. Une ligne par difficulté.

**Décisions**

- La décision, et pourquoi (alternative écartée si utile).

**Appris**

- Une ou deux notions à retenir (sert à la question de révision du `/yo`).

**Arrêt**

- Où on s'est arrêté exactement : étape de la todo, travail non commité, test en cours.

**Prochaine action**

- La toute prochaine chose à faire, assez précise pour démarrer sans réfléchir.

**Commits** : `abc1234`, `def5678` (ou « aucun »)
```

Règles :

- Factuel et court : une entrée se lit en moins d'une minute.
- Aucun secret, mot de passe, token ou donnée perso : le journal est versionné et public.
- Plusieurs features dans la session : les citer toutes dans le titre, séparées par `·`.
- Une section vide s'écrit « — », elle ne disparaît pas.
