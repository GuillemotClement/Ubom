---
name: asd-ste100
description: "Réécrit un texte français (ou anglais) pour qu'il n'ait qu'une seule lecture possible, selon les principes du Simplified Technical English (ASD-STE100). À utiliser pour des messages d'erreur, descriptions d'outils, prompts, instructions entre agents, issues, procédures ou rapports quand une mauvaise lecture a un coût, ou quand un texte est dense, vague ou ambigu. Déclencheurs : lever l'ambiguïté, clarifier ou simplifier un texte technique, langage clair, réécriture STE100, disambiguate, plain-language rewrite. Pas pour les textes créatifs ou marketing."
metadata:
  version: 0.4.1-fr
  source: https://github.com/danyuchn/asd-ste100-skill
---

# Français technique simplifié (d'après ASD-STE100)

ASD-STE100 est une norme de rédaction de l'industrie aérospatiale. Elle évite deux causes de mauvaise lecture : les mots à plusieurs sens et les phrases à plusieurs structures possibles. La norme ne couvre que l'anglais. Ce skill **adapte ses principes au français** : ne présente jamais le résultat comme « conforme STE100 ».

## Langue

- Réponds dans la langue du texte source. Ne traduis pas, sauf demande explicite.
- Texte français : applique ce fichier et `scripts/ste-lint-fr.py`.
- Texte anglais : applique `references/regles-anglais.md` (instructions d'origine) et `scripts/ste-lint.py`.
- Garde tels quels le code, les identifiants, les chemins, les commandes et les termes techniques anglais d'usage (`commit`, `token`, `endpoint`).

## Deux modes

Choisis le mode d'après le type de texte. N'annonce pas ce choix.

- **Strict** : procédures, messages d'erreur, descriptions d'outils, prompts, consignes de sécurité. Applique toutes les règles.
- **Souple** : README, descriptions de PR, issues, documentation. Applique les règles de structure. Les règles de vocabulaire sont des conseils.

## Règles de structure

| Règle | À faire | À éviter |
|---|---|---|
| Voix active | « L'agent supprime le fichier. » | « Le fichier est supprimé. », sauf si l'acteur est inconnu ou sans intérêt |
| Acteur nommé | « Le serveur envoie un mail. » | « On envoie un mail. » |
| Une instruction par phrase | « Ouvre le fichier. Lis la ligne 3. » | « Ouvre le fichier et lis la ligne 3, puis vérifie que… » |
| Longueur | 20 mots maximum pour une instruction, 25 pour une description | Les subordonnées en chaîne |
| Pas de point-virgule | Deux phrases | Tout point-virgule |
| Compléments en « de » | 2 « de » de suite maximum | « la date de fin de validité de la clé d'invitation du foyer » |
| Pronoms sans ambiguïté | Répète le nom si deux noms sont possibles | « Le service appelle le dépôt. Il renvoie une erreur. » (qui ?) |
| Pas d'ellipse | Garde le sujet, le verbe et l'article | « Fichiers non sauvegardés perdus » |
| Condition en premier | « Si le jeton expire, reconnecte-toi. » | Une condition cachée en fin de phrase |
| Listes | Une liste à partir de 3 étapes ou conditions | Une séquence noyée dans une phrase |
| Paragraphes | Un sujet, 6 phrases maximum | Plusieurs sujets |

## Règles de vocabulaire

| Règle | À faire | À éviter |
|---|---|---|
| Un mot, un sens | Un seul verbe par action dans tout le texte | Alterner « vérifier » et « contrôler » |
| Verbe, pas nom | « Analyse le log. » | « Effectue une analyse du log. » |
| Verbe simple | « Crée un cache. », « Le service peut… » | « Mets en place un cache. », « est en mesure de… » |
| Pas de « et/ou » | « A, B, ou les deux » | « A et/ou B » |
| « Plus » sans ambiguïté | « davantage de » ou « ne… aucun » | « plus de requêtes » |
| Terme métier | Le définir une fois | Un jargon jamais défini |

## Temps et modes

- Utilise le présent, le passé composé, le futur simple et l'impératif. Le passé composé est le passé courant en français : ne le signale pas.
- Évite le plus-que-parfait, le passé simple et les participes présents en tête de phrase (« Étant donné… »).
- Pour les instructions, choisis l'impératif ou l'infinitif et garde-le dans tout le texte. Garde aussi le même tutoiement ou vouvoiement que la source.
- Garde le conditionnel quand il exprime un doute. S'il exprime une obligation (« l'agent devrait lire »), écris « doit » seulement si la source impose vraiment l'action.

## Ce que tu ne dois jamais changer

1. **Le degré de certitude.** « La requête a peut-être échoué » ne devient pas « La requête a échoué ». Si une règle de style s'oppose à cette règle, le degré de certitude gagne.
2. **Les faits.** N'ajoute ni cause, ni fréquence, ni mécanisme absents de la source.
3. **Les conditions, exceptions, nombres et limites.** Si une phrase courte en perd un, garde la phrase longue et signale-le.

## Procédure

1. Lis tout le texte pour en comprendre le sens.
2. Cherche les écarts aux règles. Cherche aussi les synonymes alternés, les adjectifs promotionnels (« robuste », « puissant ») et le remplissage (« il est important de noter que »).
3. Pour un premier passage mécanique, lance `python3 scripts/ste-lint-fr.py FICHIER`, ou passe le texte sur stdin. Options : `--json`, `--baseline N`, `--disable regle1,regle2`. Le linter cherche des motifs : ignore ses faux positifs. Il ne voit pas les pronoms ambigus, les « on », les suites de « de » ni les « plus ».
4. Réécris chaque phrase concernée sans changer le sens.
5. Compare avec la source : certitude, faits, conditions.
6. Si le texte est déjà clair, dis-le et ne change rien.

## Format de sortie

**Par défaut : le texte réécrit, seul.** Pas d'introduction, de mode, de décompte ni de résumé des changements. Si tu as gardé exprès une phrase longue, ajoute une ligne `Conservé :` avec la raison.

**Sur demande** (« montre les changements », « avant/après », « quelles règles ? ») :

```markdown
| Règle | Original | Réécrit |
|---|---|---|
| Verbe, pas nom | « Effectuez une vérification du nom. » | « Vérifiez le nom. » |
```

## Limites

- Ne simplifie pas un texte créatif, marketing ou persuasif.
- Un texte vide de sens reste vide après réécriture : dis-le au lieu de le polir.
- Le but est de supprimer l'ambiguïté, pas de faire court.
- Pour une documentation aéronautique officielle, renvoie vers la [norme](https://www.asd-ste100.org/).

## Ressources

- `examples/avant-apres-fr.md` : exemples en français.
- `references/regles-anglais.md`, `references/writing-rules.md`, `examples/before-after.md` : règles, sources et exemples pour l'anglais.
