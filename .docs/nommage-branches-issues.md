# Convention de nommage – Issues et branches

Décidé le 2026-12-26. S'applique aux nouvelles issues et aux nouvelles branches.

## La règle

L'issue et sa branche portent **le même nom**. La branche ajoute seulement le numéro de l'issue.

| Élément | Format | Exemple |
| --- | --- | --- |
| Issue | `type/sujet` | `refactor/component-naming` |
| Branche | `type/numéro-sujet` | `refactor/34-component-naming` |
| Titre de la PR | `type(scope): description` | `refactor(front): harmonize component naming` |

Le numéro n'est pas dans le titre de l'issue : GitHub le donne à la création et l'affiche déjà à côté du titre.

1. **Un type de la liste ci-dessous**, le même que pour les commits.
2. **Un sujet en anglais**, en minuscules, avec des tirets : pas d'espace, d'accent ni de `_`.
3. **Deux à quatre mots** : le détail va dans la description de l'issue.
4. **Une issue = une branche = une PR**.
5. **Un suffixe `-api` ou `-front`** si le même sujet existe des deux côtés : `feat/join-request-api`, `feat/join-request-front`.

| Type | Pour |
| --- | --- |
| `feat` | Une nouvelle fonctionnalité |
| `fix` | Une correction de bug |
| `refactor` | Une réorganisation du code, même comportement |
| `test` | Des tests seulement |
| `docs` | De la documentation seulement |
| `ci` | Les workflows GitHub Actions |
| `chore` | L'outillage, la configuration, les dépendances |

| ✅ Correct | ❌ À éviter | Raison |
| --- | --- | --- |
| `feat/19-principal-hub` | `hub-passer_foyer_principal` | Pas de type ni de numéro, français, `_` |
| `fix/41-login-redirect` | `fix/41` | Le sujet manque |

## Exception : les issues parentes

Une issue parente regroupe d'autres issues et n'a pas de branche. Elle porte seulement le nom du domaine : `Foyer`, `Auth`.

## Du début à la fin

1. Créer l'issue `refactor/component-naming`. GitHub lui donne le numéro 34.
2. Partir de `dev` à jour :

   ```bash
   git switch dev && git pull && git switch -c refactor/34-component-naming
   ```

3. Ouvrir la PR vers `dev`, avec `Closes #34` dans la description.
4. Merger avec **Squash and merge**, puis supprimer la branche.

`Closes #34` ferme l'issue seulement quand le commit arrive dans `main`, la branche par défaut.
