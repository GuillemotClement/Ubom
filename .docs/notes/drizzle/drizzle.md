# Drizzle

Méthodes de repository (requêtes, types de retour, rôle du service) : voir [drizzle-repository.md](drizzle-repository.md).

## FK : `onDelete` / `onUpdate`

Règle appliquée **par PostgreSQL** sur les lignes enfants quand la ligne parente référencée est supprimée (`onDelete`) ou que sa clé change (`onUpdate`).

| Action | Effet sur les lignes enfants |
| --- | --- |
| `no action` *(défaut)* | Suppression du parent refusée tant qu'il a des enfants (vérif reportable en fin de transaction) |
| `restrict` | Idem, mais vérifié immédiatement |
| `cascade` | Les enfants sont supprimés (ou mis à jour) avec le parent |
| `set null` | La FK des enfants passe à `NULL` (colonne nullable obligatoire) |
| `set default` | La FK des enfants prend sa valeur par défaut (qui doit exister dans le parent) |

```ts
userId: integer('user_id')
  .notNull()
  .references(() => user.id, { onDelete: 'cascade' }),
```

À retenir :
- `onDelete` s'applique à **toute la contrainte**, jamais selon la valeur d'une autre colonne (ex. `isOwner`) → ce genre de règle relève du métier.
- `onUpdate` : inutile avec des PK `generatedAlwaysAsIdentity()` (non modifiables) → ne pas le définir.
- Ne pas confondre avec `.$onUpdate(() => new Date())` : fonction **Drizzle** (côté Node) qui remplit une colonne à chaque `update()` fait via Drizzle.
- Table de liaison → souvent `cascade` ; table de référence (rôles, statuts) → `restrict`.
- Erreur PG levée par `restrict` / `no action` : code `23503` (à traduire en `409` côté API).

## Seed

Deux cas :

| Données | Où | Exécution |
| --- | --- | --- |
| **Référence** indispensables (rôles, statuts) | Migration custom | Une seule fois par base (registre `drizzle.__drizzle_migrations`) |
| **Dev** (faux users, faux foyers) | Script `src/database/seed.ts` | À la demande, doit être idempotent |

Migration de données :

```bash
pnpm db:generate --custom --name seed_hub_reference   # crée un migration.sql vide
pnpm db:migrate                                        # applique les migrations non encore jouées
```

```sql
INSERT INTO "hub_role" ("name") VALUES ('Membre'), ('Administrateur')
ON CONFLICT ("name") DO NOTHING;
```

- Ne pas fournir `id` (`GENERATED ALWAYS`).
- `ON CONFLICT ... DO NOTHING` (ou `.onConflictDoNothing()` en Drizzle) → rejouable sans erreur.
- L'ordre compte : la migration de données passe **après** celle qui crée les tables.
