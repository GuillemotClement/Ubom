# Exemples avant / après

## Message d'erreur

**Avant :**
> Une erreur est peut-être survenue lors du traitement de votre demande en raison d'une éventuelle incompatibilité de format, laquelle pourrait être due à une version obsolète du client.

**Après :**
> Votre demande a peut-être échoué. La cause est peut-être un format de données incompatible. Une version obsolète du client pourrait expliquer cette incompatibilité.

Les trois doutes restent. « Votre demande a échoué » serait plus court, mais faux : le système ne le sait pas.

## Règle métier

**Avant :**
> La suppression du foyer ne peut être effectuée que par le propriétaire, un successeur devant être désigné s'il y a plusieurs membres.

**Après :**
> Seul le propriétaire peut supprimer le foyer. Si le foyer a plusieurs membres, le propriétaire doit d'abord désigner un successeur.

Point à vérifier : « le propriétaire doit désigner » est une déduction. La source ne dit pas qui désigne le successeur. En cas de doute, pose la question à l'auteur.

## Instruction à un agent

**Avant :**
> Une fois le job terminé et sous réserve qu'aucune erreur n'ait été levée, il convient de procéder à la lecture de l'artefact ; à noter que des artefacts partiels sont parfois produits en cas de timeout.

**Après :**
> Attends la fin du job. Si le job n'a levé aucune erreur, lis l'artefact. Attention : un timeout produit parfois un artefact partiel.

La source ne dit pas quoi faire d'un artefact partiel. La réécriture ne l'invente pas.

## Pronom ambigu

**Avant :**
> Le service appelle le dépôt. S'il renvoie `undefined`, il lève une erreur 404.

**Après :**
> Le service appelle le dépôt. Si le dépôt renvoie `undefined`, le service lève une erreur 404.
