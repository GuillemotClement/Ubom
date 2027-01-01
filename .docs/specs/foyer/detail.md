# Foyer - page détail

- **Route** : `/hubs/detail/:id` · **API** : `GET /hubs/:id`
- **Accès** : membres du foyer avec le statut « Validé »

Les lignes marquées ❓ sont des propositions. Elles dépendent de la section « À décider ».

## But

Voir qui fait partie du foyer, avec le rôle et le statut de chaque personne.

Ordre d'importance : 1. les membres · 2. l'identité du foyer · 3. l'adresse · 4. la suppression.

## User stories

### 1. Consulter le foyer

En tant que membre, je veux voir les informations du foyer, afin de vérifier que je suis dans le bon foyer.

- Le nom et l'adresse complète sont visibles.
- Mon rôle est visible. Si je suis propriétaire, ou si ce foyer est mon foyer principal, la page l'indique.

### 2. Consulter les membres

En tant que membre, je veux voir la liste des membres, afin de savoir qui fait partie du foyer et avec quels droits.

- Chaque membre a un e-mail, un rôle, un statut et une date d'ajout.
- Le propriétaire et ma propre ligne sont identifiables.
- Le nombre de membres compte seulement les membres validés.

### 3. Traiter une demande

En tant qu'administrateur, je veux accepter ou refuser une demande, afin de contrôler qui entre dans le foyer.

- Un filtre sur les status, et roles est disponible
- Les demandes en attente se repèrent sans parcourir toute la liste.
- Demande acceptée → la personne a le statut « Validé ».
- Demande refusée → la personne à le statut "Refuser"
- Un simple membre ne peut pas réaliser d'actions, mais peut voir les membres avec le status valider

### 4. Inviter une personne

En tant qu'administrateur, je veux copier la clé d'invitation, afin de l'envoyer à une personne.

- La clé s'affiche à la demande, pas directement dans la page.
- Après la copie, un message le confirme.

### 5. Supprimer le foyer

En tant que propriétaire, je veux supprimer le foyer quand il ne sert plus.

- Je suis le seul membre → suppression possible, après une confirmation.
- Il y a d'autres membres → suppression bloquée, et la page explique qu'il faut d'abord désigner un successeur.

## Données affichées

| Bloc     | Donnée               | Champ API                   | Remarque                     |
| -------- | -------------------- | --------------------------- | ---------------------------- |
| Identité | Nom                  | `name`                      | 100 caractères maximum       |
| Identité | Mon rôle             | `role`                      | Membre, Administrateur       |
| Identité | Je suis propriétaire | `isOwner`                   | seulement si vrai            |
| Identité | Foyer principal      | `isPrincipal`               | seulement si vrai            |
| Adresse  | Rue, ville, pays     | `street`, `city`, `country` | rue : 200 caractères maximum |
| Membres  | E-mail               | `members[].email`           | peut être long               |
| Membres  | Rôle                 | `members[].role`            | Membre, Administrateur       |
| Membres  | Statut               | `members[].status`          | voir les libellés            |
| Membres  | Date d'ajout         | `members[].addedAt`         | format `02/11/2026`          |
| Membres  | Est propriétaire     | **absent de l'API**         | à ajouter                    |

Libellés des statuts : `Valider` → « Validé », `En attente` → « En attente », `Refuser` → « Refusé ».

Le propriétaire n'est pas un rôle : c'est une information en plus. Un propriétaire a aussi un rôle.

## Actions par profil

| Action                          | Membre | Administrateur | Propriétaire |
| ------------------------------- | ------ | -------------- | ------------ |
| Voir le foyer et les membres    | oui    | oui            | oui          |
| Modifier le foyer               | non    | non            | oui          |
| Inviter une personne            | oui    | oui            | oui          |
| Accepter ou refuser une demande | non    | oui            | oui          |
| Changer le rôle d'un membre     | non    | oui            | oui          |
| Retirer un membre               | non    | oui            | oui          |
| Désigner un successeur          | non    | non            | oui          |
| Supprimer le foyer              | non    | non            | oui          |

- Une action interdite n'est pas affichée. Exception : la suppression bloquée, que le propriétaire voit avec son explication.
- Personne ne peut retirer le propriétaire.
- Retirer un membre et supprimer le foyer demandent une confirmation.

- un administrateur et propriétaire pour accepter une demande, changer un rôle et retirer un membre
- un membre peut voir la clé d'invitation
- un membre ne voir que les membres accepter
- un membre peut quitter le foyer depuis cette page

## États

| État                                    | Attendu                                                                            |
| --------------------------------------- | ---------------------------------------------------------------------------------- |
| Chargement                              | v1 : indicateur dans une feuille ; v2 : squelette, la structure reste stable       |
| Foyer introuvable ou accès refusé (404) | « Ce foyer n'existe pas ou vous n'y avez pas accès », avec un lien vers « Mes foyers » |
| Erreur du serveur                       | message et bouton « Réessayer »                                                    |
| Un seul membre                          | invitation à ajouter une personne                                                  |
| Aucune demande en attente               | rien : pas de bloc vide                                                            |
| Action en cours                         | bouton désactivé, pas de double envoi                                              |
| Échec d'une action                      | message près de l'action, la liste ne change pas                                   |

## Maquettes attendues

1. Vue propriétaire : 4 membres validés, 1 demande en attente, suppression bloquée.
2. Vue simple membre : mêmes données, sans les actions.
3. Vue propriétaire seul dans le foyer : suppression possible.
4. Vue propriétaire en largeur mobile (390 px).

Données fictives : « Maison Melrand », 12 rue du Blavet, Melrand, France. Prévoir un e-mail long.

## Hors périmètre

- Formulaire de modification du foyer (page `edit`).
- Recherche d'un foyer avec une clé (page liste).
- Régénération de la clé d'invitation.
