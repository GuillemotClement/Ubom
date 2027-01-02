# Contrainte d'unicité 

Permet d'ajouter une règle dans la base de donnée: deux lignes ne peuvent avoir la même valeur dans une colonne ou un groupe de colonne.
Si un `INSERT` ou un `UPDATE` ne respecte pas cette contrainte, la base de donnée refuse. (23505 pour PostgreSQL).

## Contrainte sur une colonne unique 

```ts
email: text('email').notNull().unique()
```

## Contraine sur plusieurs colonne 

La contrainte vérifie que la combinaison de valeurs est unique. 

Par exemple, les demandes pour rejoindre un foyer. Dans cette table `hubUser`, qui représente la relation entre un foyer et un user.
Dans celle ci, un utilisateur peut être associer à plusieurs foyer, mais une seule fois par foyer.

```ts
export const hubUser = pgTable(
  'hub_user',
  {
    id: primaryId(),
    hubId: uuid('hub_id')
      .notNull()
      .references(() => hub.id, { onDelete: 'restrict' }),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    ...
  },
  // on ajoute la contrainte sur les deux colonnes
  (table) => [unique().on(table.userId, table.hubId)],
);
```

## Contrainte unique partiel 

La règle s'applique seulement qu ligne qui respectent une conditon: `uniqueIndex('nom').on(...).where(...)`

Ici dans l'exemple, un user ne peut avoir qu'un seul foyer principal.

```ts
(table) => [
    unique().on(table.userId, table.hubId),
    // contrainte partiel -> un user ne peut avoir qu'un foyer isPrincipal
    uniqueIndex('hub_user_one_principal_per_user')
      .on(table.userId)
      .where(sql`${table.isPrincipal} = true`),
  ],
```
