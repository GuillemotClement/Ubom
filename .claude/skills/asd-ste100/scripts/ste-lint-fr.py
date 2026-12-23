#!/usr/bin/env python3
"""Linter STE pour les textes en français.

Réutilise l'analyse Markdown de ste-lint.py (fichier d'origine, non modifié) et
remplace seulement les règles propres à la langue. Mêmes options, mêmes codes de
sortie : voir ste-lint.py.

    ste-lint-fr.py FICHIER [FICHIER ...]
    echo "texte" | ste-lint-fr.py [--json]
    ste-lint-fr.py --selftest

Ne signale jamais la modalité (peut, pourrait, semble) : le doute fait partie du
sens. Ne signale pas le passé composé, qui est le passé courant en français.
"""
import functools
import importlib.util
import json
import re
import sys
from pathlib import Path

sys.dont_write_bytecode = True  # pas de __pycache__ dans le dossier du skill
_spec = importlib.util.spec_from_file_location("ste_lint", Path(__file__).with_name("ste-lint.py"))
base = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(base)

PARTICIPES_IRREGULIERS = (
    "fait|mis|remis|transmis|permis|pris|repris|compris|écrit|décrit|inscrit|construit|"
    "produit|réduit|détruit|traduit|ouvert|couvert|offert|lu|élu|vu|reçu|perdu|rendu|"
    "vendu|attendu|défini|fourni|rempli|choisi|saisi|obtenu|maintenu|interrompu|"
    "requis|exclu|inclus|résolu|connu"
)
# « est arrivé » est un passé composé actif, pas un passif.
VERBES_AVEC_ETRE = "allé|arrivé|entré|rentré|monté|remonté|tombé|resté|retourné|passé|né|décédé"

REGLES = [
    ("semicolon", "advisory-free",
     re.compile(r";"),
     "Point-virgule interdit (règle 8.1). Fais deux phrases."),
    ("phrasal-verb", "advisory-free",
     re.compile(r"\b(?:(?:mett(?:re|ez|ons|ent|ait|ant)|met|mets|mis(?:e|es)?) en (?:œuvre|oeuvre|place)"
                r"|(?:être|est|sont|es|êtes|sommes|était|étaient|sera|seront) en mesure d(?:e\b|['’])"
                r"|(?:faire|fait|fais|faites|font) en sorte)", re.I),
     "Locution verbale. Utilise un seul verbe simple (créer, installer, pouvoir)."),
    ("marketing-adjective", "advisory-free",
     re.compile(r"\b(robustes?|puissante?s?|innovante?s?|révolutionnaires?|ultra[- ]rapides?|"
                r"incontournables?|exceptionnel(?:le)?s?|sans effort|sans couture|"
                r"(?:de|à la) pointe de la technologie|clés? en main)\b", re.I),
     "Adjectif promotionnel. Supprime-le, ou donne la mesure qui le justifie."),
    ("nominalization", "advisory-free",
     re.compile(r"\b(?:(?:effectu|réalis)(?:er|e|es|ez|ons|ent|é|ait|aient|era|eront)"
                r"|proc[éè]d(?:er|e|es|ez|ons|ent|é|ait|aient|era|eront) à)\s+"
                r"(?:(?:une?|la|le|les|des)\s+|l['’])\w+(?:tion|sion|ment|age|ance|ence|yse)s?\b", re.I),
     "Action figée dans un nom. Utilise le verbe (analyser, pas effectuer une analyse)."),
    ("filler", "advisory-free",
     re.compile(r"\b(?:il (?:est important de|est à|convient de|faut) (?:noter|souligner|rappeler|préciser)"
                r"|à noter) que?\b|\bil (?:est important de|convient de) (?:noter|souligner|rappeler|préciser) qu['’]", re.I),
     "Formule de remplissage. Énonce directement le fait."),
    ("and-or", "advisory",
     re.compile(r"\bet/ou\b", re.I),
     "« et/ou » a plusieurs lectures. Écris « A, B, ou les deux »."),
    ("passive-voice", "advisory",
     re.compile(r"(?<!-)(?<!\bs['’])(?<!\bme )(?<!\bte )(?<!\bse )(?<!\bnous )(?<!\bvous )"
                r"\b(?:est|sont|était|étaient|sera|seront|serait|seraient|soit|soient|été|être|fut|furent)\s+"
                r"(?:(?:pas|plus|jamais|déjà|bien|toujours|automatiquement)\s+)?"
                r"(?!(?:" + VERBES_AVEC_ETRE + r")(?:e|s|es)?\b)"
                r"(?:\w{2,}é(?:e|s|es)?|(?:" + PARTICIPES_IRREGULIERS + r")(?:e|s|es)?)\b", re.I),
     "Passif possible. Nomme l'acteur et utilise la voix active, sauf si l'acteur est inconnu ou sans intérêt."),
]

# Un mot, un sens : verbes que l'on alterne souvent pour la même action.
SYNONYMES = [
    ("vérifier", "contrôler"),
    ("supprimer", "effacer"),
    ("démarrer", "lancer"),
    ("arrêter", "stopper"),
    ("afficher", "montrer"),
    ("utiliser", "employer"),
    ("corriger", "réparer"),
    ("envoyer", "transmettre"),
    ("récupérer", "obtenir"),
    ("modifier", "changer"),
]
VERBES_IRREGULIERS = {
    "transmettre": r"transmet(?:s|tre|tez|tons|tent|tant|tait|taient|tra|tront)?|transmis(?:e|es)?",
    "obtenir": r"obten(?:ir|ez|ons|ait|aient|ant|u|ue|us|ues)|obtien(?:s|t|nent|dra|dront)",
    # sans « employé », qui est surtout le nom d'une personne
    "employer": r"employ(?:er|ez|ons|ait|aient|ant)|emploi(?:e|es|ent|era|eront)",
    "envoyer": r"envoy(?:er|ez|ons|ait|aient|ant|é|ée|és|ées)|envoi(?:e|es|ent)|enver(?:ra|ront)",
    "récupérer": r"récup[éè]r(?:er|e|es|ez|ons|ent|ait|aient|ant|é|ée|és|ées|era|eront)",
}
TERMINAISONS = "er|e|es|ez|ons|ent|ait|aient|ant|é|ée|és|ées|era|eront|erez|erait|eraient"


@functools.lru_cache(maxsize=None)
def _formes(verbe):
    formes = VERBES_IRREGULIERS.get(verbe)
    if formes is None:
        radical = verbe[:-2]
        if radical.endswith("c"):    # lancer, lançons
            radical = radical[:-1] + "[cç]"
        elif radical.endswith("g"):  # changer, changeons
            radical += "e?"
        formes = radical + "(?:" + TERMINAISONS + ")"
    return re.compile(r"\b(?:" + formes + r")\b", re.I)


def _traduire(f):
    """Traduit les messages que ste-lint.py construit lui-même."""
    if f["rule"] == "long-sentence":
        n = f["match"].split()[0]
        return {**f, "match": f"{n} mots",
                "message": f"Phrase de {n} mots (maximum {base.MAX_WORDS}). Coupe-la."}
    if f["rule"] == "synonym-rotation":
        a, b = re.findall(r"'([^']+)'", f["message"])[:2]
        return {**f, "message": f"« {a} » et « {b} » nomment la même action. Choisis-en un et garde-le."}
    if f["rule"] == "dangling-conjunction":
        return {**f, "message": "L'élément de liste finit par « et » ou « ou ». Complète-le ou retire la conjonction."}
    return f


def rapport(findings, words_total, as_json, hard_count, baseline):
    findings = [_traduire(f) for f in findings]
    taux = round(len(findings) * 100 / words_total, 1) if words_total else 0.0
    if as_json:
        print(json.dumps({"violations": findings, "count": len(findings),
                          "hard_count": hard_count, "baseline": baseline,
                          "words": words_total, "per_100_words": taux},
                         indent=2, ensure_ascii=False))
        return
    for f in findings:
        print(f"{f['file']}:{f['line']}:{f['col']} {f['rule']} : {f['message']} [{f['match']}]")
    print(f"\n{len(findings)} écarts ({hard_count} bloquants, {baseline} tolérés), "
          f"{words_total} mots, {taux} pour 100 mots")


def selftest():
    cas = [
        ("Le job est fini ; relance-le.", {"semicolon"}),
        ("Il faut mettre en place un cache.", {"phrasal-verb"}),
        ("Le service est en mesure d'envoyer un mail.", {"phrasal-verb"}),
        ("Une API robuste.", {"marketing-adjective"}),
        ("Effectuez une vérification du fichier.", {"nominalization"}),
        ("Procéder à l'installation du paquet.", {"nominalization"}),
        ("Il est important de noter que le cache expire.", {"filler"}),
        ("Il convient de noter qu'un cache expire.", {"filler"}),
        ("Lis le nom et/ou la clé.", {"and-or"}),
        ("Le fichier est supprimé.", {"passive-voice"}),
        ("La clé a été envoyée.", {"passive-voice"}),
        ("Le foyer n'est pas ouvert.", {"passive-voice"}),
        ("Vérifie le nom. Contrôle la clé.", {"synonym-rotation"}),
        ("Lancez le job. Nous démarrons le serveur.", {"synonym-rotation"}),
        ("- Lis le fichier et\n- Ferme le fichier", {"dangling-conjunction"}),
        (" ".join(["mot"] * 26) + ".", {"long-sentence"}),
        # textes conformes
        (" ".join(["mot"] * 25) + ".", set()),
        ("La requête a peut-être échoué. Le serveur pourrait être en panne.", set()),
        ("L'agent a supprimé le fichier.", set()),
        ("La demande est arrivée. Le job s'est arrêté.", set()),
        ("L'employé utilise la clé.", set()),
        ("Indique le dossier où\nle fichier se trouve.", set()),
        ("Exécute `a ; b` puis lis le résultat.", set()),
    ]
    for texte, attendu in cas:
        obtenu = {f["rule"] for f in base.lint(texte)[0]}
        assert obtenu == attendu, f"{texte!r} : attendu {attendu}, obtenu {obtenu}"
    print("selftest OK")


base.RULE_IDS = (base.RULE_IDS - {r[0] for r in base.RULES}) | {r[0] for r in REGLES}
base.RULES = REGLES
base.SYNONYM_GROUPS = SYNONYMES
base._word_re = _formes
base.CONJUNCTION_END = re.compile(r"\b(?:et|ou)\s*$", re.I)
base.ABBREVIATIONS = {"cf.", "env.", "ex.", "p.", "m.", "mme.", "dr.", "fig.", "art.", "vs."}
base.report = rapport
base.selftest = selftest

if __name__ == "__main__":
    sys.exit(base.main(sys.argv[1:]))
