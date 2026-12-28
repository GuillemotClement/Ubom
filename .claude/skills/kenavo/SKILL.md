---
name: kenavo
description: Fin de session de travail sur Korrweb Dashboard. Rédige l'entrée de la session dans le journal de bord `.docs/journal/` (fait, difficultés, décisions, point d'arrêt, prochaine action, commits), la fait valider, puis l'ajoute en haut du fichier de la semaine ISO. À utiliser quand l'utilisateur tape `/kenavo` ou dit qu'il termine sa session.
---

# /kenavo : entrée de fin de session dans le journal de bord

Une seule entrée par session. Elle sert à reprendre plus tard avec `/yo` : elle doit dire **pourquoi** et **ce qui a coincé**, pas seulement **quoi** (git le dit déjà).

## Où écrire

- Dossier : `.docs/journal/` (versionné).
- Fichier : semaine ISO de la date du jour, `AAAA-Www.md`, obtenu avec `date +%G-W%V` (ex. `2026-W49.md`). Le tri alphabétique des fichiers est donc chronologique.
- Dans le fichier : entrées de la **plus récente à la plus ancienne**. La nouvelle entrée s'insère juste sous le titre du fichier.
- Fichier absent : le créer avec le titre `# Journal de bord · semaine AAAA-Www`, suivi d'une ligne vide.

## Procédure

1. **Rassembler les faits**
   - `date +%F` et `date +%G-W%V`.
   - Dernière entrée du journal (fichier de semaine le plus récent, première entrée `## `) : récupérer son dernier commit cité.
   - `git log --oneline <dernier commit cité>..HEAD` (toute la branche courante s'il n'y a pas encore d'entrée) : ce sont les commits de cette session, **y compris ceux faits hors de Claude**.
   - `git branch --show-current` et `git status --short` : travail non commité.
   - La sous-tâche en cours dans `.docs/todo/<feature>/` (fichiers modifiés pendant la session, ou sous-tâche « 🚧 En cours » du `README.md` de la feature).
2. **Mettre à jour la todo de la feature** d'après le code : skill `feature-todo`, procédure E, relevé des `TODO` du code compris (le fichier est modifié directement, sans attendre la validation du journal). Son compte rendu nourrit les sections « Fait » et « Arrêt » ; ses questions ouvertes sont posées avec le brouillon.
3. **Relire la conversation** pour en tirer les difficultés, leur cause et leur solution, les décisions et leur raison, les questions restées ouvertes.
4. **Demande moi ce qui est prévu pour la suite** pour ajouter des éléments pour la prochaine session (quels features travailler, etc)
5. **Rédiger le brouillon** au format ci-dessous et le **montrer à l'utilisateur**. Afficher le brouillon, et demander s'il veut corriger ou compléter, en particulier les difficultés vécues hors de la conversation.
6. **Après validation seulement** : insérer l'entrée en haut du fichier de la semaine.
7. Ne pas commiter. Proposer à l'utilisateur d'inclure le journal et la todo dans son prochain commit (ex. `docs: journal de session`).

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
