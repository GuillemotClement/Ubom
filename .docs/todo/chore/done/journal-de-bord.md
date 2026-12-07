# Chore - journal-de-bord

Garder un historique des sessions de travail (fait, difficultés, décisions, point d'arrêt) et reprendre une session avec un brief.

- Décidé (2026-12-03) : journal versionné dans `.docs/journal/`, un fichier par **semaine ISO** (`AAAA-Www.md`, obtenu avec `date +%G-W%V`), entrées de la plus récente à la plus ancienne.
- Décidé (2026-12-03) : `/yo` = brief de début de session, `/kenavo` = entrée de fin de session, validée avant écriture.
- Décidé (2026-12-03) : pas de hook `SessionStart` (brief seulement à la demande) ; pas de hook Git (aucun contexte, journal toujours en retard d'un commit).
- Décidé (2026-12-03) : une seule entrée par session, écrite au `/kenavo`.

- **Issue** : à créer · **Dépend de** : — · **Feature** : [Chore](../README.md)

## Tâches

—

## Tests

—

## Réalisé

- [x] Skill `/kenavo` : format d'une entrée, fichier de la semaine créé au besoin, entrée insérée en haut, commits depuis la dernière entrée, brouillon validé avant écriture ; mise à jour de la todo d'après le code (procédure E).
- [x] Skill `/yo` : dernier fichier de semaine, croisement avec git, la todo et GitHub, ce qui a bougé depuis, question de révision.
- [x] README : `/yo` et `/kenavo` dans la section « Documentation et suivi des features ».
- [x] Premier `/kenavo` (session du 2026-12-03) ; `/yo` utilisé en début de session le 2026-12-05.
