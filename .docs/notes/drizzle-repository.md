# Repository Drizzle : fiche récap

Comment écrire une méthode de repository propre avec Drizzle : la requête, le type de retour et ce que le service en fait.
Construite à partir des questions posées sur la feature foyer (`src/features/hubs/`), le 2026-12-12.

Voir aussi : [drizzle.md](drizzle.md) (clés étrangères, seed) et [workflow-tdd.md](../workflow-tdd.md) (tests).

---

## 1. La règle d'or : qui fait quoi

| Couche | Rôle | Ne fait **jamais** |
| --- | --- | --- |
| **Repository** | Lit et écrit les données. Renvoie ce qu'il a trouvé : une ligne, une liste, un nombre, un booléen ou `undefined`. | Lever une exception HTTP (`NotFoundException`…), décider d'un droit d'accès |
| **Service** | Applique les règles métier, vérifie les droits, choisit l'exception HTTP | Écrire du SQL |
| **Controller** | Valide les entrées (schémas Zod) et appelle le service | Contenir de la logique |

> Le repository **constate** (« aucune ligne »), le service **décide** (« donc 404 »).

Pourquoi : les services restent lisibles, et les tests unitaires du service ne mockent que le repository, jamais Drizzle.

---

## 2. Quel type de retour pour quelle question

| Question posée à la base | Retour du repository | Cas « rien trouvé » | Réaction du service |
| --- | --- | --- | --- |
| Une liste (`findAllBy…`) | `Promise<T[]>` | `[]` : **ce n'est pas une erreur** | Renvoyer le tableau tel quel |
| Un élément (`findOneBy…`) | `Promise<T \| undefined>` | `undefined` | `NotFoundException` (404) |
| Un nombre (`count…`) | `Promise<number>` | `0` | Selon le besoin métier |
| Oui ou non (`userIsOwner`, `exists…`) | `Promise<boolean>` | `false` | `ForbiddenException` (403) si besoin |
| Une écriture (`create`, `update`) | `Promise<T>` ou `Promise<T \| undefined>` | `undefined` si `update` n'a touché aucune ligne | 404 |
| Une suppression (`remove`) | `Promise<boolean>` | `false` | 404 |

À retenir :
- **Jamais `null` pour une liste vide** : Angular boucle sur `[]` sans cas particulier.
- **`undefined` plutôt que `null`** : c'est ce que donne `const [row] = …` quand il n'y a pas de ligne.
- **Le type doit dire la vérité.** `const [row] = await …` type `row` comme toujours présent (l'option `noUncheckedIndexedAccess` n'est pas activée). Écrire `Promise<Hub>` alors que `row` peut être `undefined` est un mensonge que TypeScript ne détecte pas : écrire `Promise<Hub | undefined>`.

---

## 3. Les modèles de requêtes

### 3.1 Colonnes réutilisables

```ts
const hubColumns = {
  id: hub.id,
  name: hub.name,
  street: hub.street,
  city: hub.city,
  country: hub.country,
  createdAt: hub.createdAt,
  updatedAt: hub.updatedAt,
};
```

| Écriture | Résultat |
| --- | --- |
| `.select(hubColumns)` | ✅ `{ id, name, … }` |
| `.select({ ...hubColumns, memberCount: … })` | ✅ les colonnes plus un champ |
| `.select({ hubColumns })` | ❌ `{ hubColumns: { id, name, … } }` : les accolades créent une clé |
| `.select()` avec des jointures | ⚠️ `{ hub: {…}, hub_user: {…}, hub_status: {…} }` : un objet par table |

### 3.2 Liste paginée

```ts
findAllByUserId(userId: string, { limit, offset }: listHubsQuery): Promise<Hub[]> {
  return this.db
    .select(hubColumns)
    .from(hubUser)
    .innerJoin(hub, eq(hubUser.hubId, hub.id))
    .innerJoin(hubStatus, eq(hubUser.hubStatusId, hubStatus.id))
    .where(
      and(
        eq(hubUser.userId, userId),
        eq(hubStatus.name, HUB_STATUS.VALIDER),
      ),
    )
    .orderBy(hub.createdAt, hub.id) // id en second : ordre stable entre les pages
    .limit(limit)
    .offset(offset);
}
```

- Pas de `async`/`await` : on renvoie directement la requête, que l'appelant attend.
- Sans résultat, Drizzle renvoie `[]` : pas de `if`.
- `offset` vaut **0** par défaut dans le schéma Zod (`offset` = nombre de lignes à sauter).
- Toujours un `orderBy` qui départage les égalités, sinon une ligne peut apparaître sur deux pages, ou sur aucune.

### 3.3 Un seul élément, avec contrôle d'accès

```ts
async findOneById(userId: string, hubId: string): Promise<Hub | undefined> {
  const [row] = await this.db
    .select(hubColumns)
    .from(hubUser)
    .innerJoin(hub, eq(hubUser.hubId, hub.id))
    .innerJoin(hubStatus, eq(hubUser.hubStatusId, hubStatus.id))
    .where(
      and(
        eq(hub.id, hubId),
        eq(hubUser.userId, userId), // le user doit être membre : évite l'IDOR
        eq(hubStatus.name, HUB_STATUS.VALIDER),
      ),
    )
    .limit(1);

  return row;
}
```

**IDOR** (*Insecure Direct Object Reference*) : sans le filtre sur `userId`, n'importe qui lirait n'importe quel hub en changeant l'id dans l'URL.

### 3.4 Une seule valeur

```ts
async findUserRoleForHub(userId: string, hubId: string): Promise<HUB_ROLE | undefined> {
  const [row] = await this.db
    .select({ role: hubRole.name })
    .from(hubUser)
    .innerJoin(hubRole, eq(hubUser.hubRoleId, hubRole.id))
    .where(and(eq(hubUser.hubId, hubId), eq(hubUser.userId, userId)))
    .limit(1);

  return row?.role; // la valeur, pas l'objet { role }
}
```

Pour que `hubRole.name` soit typé `HUB_ROLE` et pas `string`, l'indiquer dans le schéma :

```ts
name: text('name').$type<HUB_ROLE>().notNull().unique(),
```

`$type` ne change rien en base : c'est une promesse faite à TypeScript, que le seed doit tenir.

### 3.5 Compter

```ts
import { and, count, eq } from 'drizzle-orm'; // ⚠️ pas depuis 'console'

async getNumberOfMember(hubId: string): Promise<number> {
  const [row] = await this.db
    .select({ count: count() })
    .from(hubUser)
    .innerJoin(hubStatus, eq(hubUser.hubStatusId, hubStatus.id))
    .where(and(eq(hubUser.hubId, hubId), eq(hubStatus.name, HUB_STATUS.VALIDER)));

  return row?.count ?? 0;
}
```

- `count()` génère `COUNT(*)` et Drizzle le convertit en `number` (Postgres le renvoie sinon en texte).
- Un `COUNT` renvoie toujours une ligne, mais TypeScript ne le sait pas : `?? 0` sert de garde-fou.
- Sans jointure ni filtre complexe : `this.db.$count(hubUser, eq(hubUser.hubId, hubId))`.

### 3.6 Oui ou non (existence)

```ts
async userIsOwner(userId: string, hubId: string): Promise<boolean> {
  const [row] = await this.db
    .select({ id: hubUser.id }) // une petite colonne, jamais select({})
    .from(hubUser)
    .where(
      and(
        eq(hubUser.userId, userId),
        eq(hubUser.hubId, hubId),
        eq(hubUser.isOwner, true),
      ),
    )
    .limit(1); // on s'arrête à la première ligne trouvée

  return row !== undefined;
}
```

Si plusieurs méthodes lisent la même ligne (`findUserRoleForHub`, `userIsOwner`…), une seule méthode `findMembership(userId, hubId)` qui renvoie `{ role, isOwner, status } | undefined` évite plusieurs requêtes pour la même ligne.

### 3.7 Créer, avec une transaction

```ts
async create(data: HubInsert, roleId: string, statusId: string, userId: string): Promise<Hub> {
  return this.db.transaction(async (tx) => {
    const [created] = await tx.insert(hub).values(data).returning();
    if (!created) {
      throw new Error('Hub insert returned no row'); // bug technique : 500, pas une erreur HTTP
    }

    await tx.insert(hubUser).values({
      hubId: created.id,
      hubRoleId: roleId,
      hubStatusId: statusId,
      userId,
      isOwner: true,
    });

    return created;
  });
}
```

- Dans la transaction, **utiliser `tx`**, jamais `this.db` : sinon la requête sort de la transaction.
- Une exception dans le callback annule tout (rollback).
- `.returning()` renvoie les lignes insérées : pas besoin de relire.

### 3.8 Modifier

```ts
async update(hubId: string, dto: UpdateHubDto): Promise<Hub | undefined> {
  const [updated] = await this.db
    .update(hub)
    .set(dto) // pas besoin de { ...dto }
    .where(eq(hub.id, hubId))
    .returning(hubColumns);

  return updated;
}
```

- Le **service vérifie les droits avant** (rôle admin), puis appelle `update` par id.
- `UPDATE` et `DELETE` ne portent que sur **une table** : `where(eq(hubUser.userId, …))` dans un `update(hub)` fait planter Postgres (`missing FROM-clause entry`), et TypeScript ne voit rien.
- Les champs `undefined` de `dto` sont ignorés : seuls les champs envoyés changent.
- Refuser `{}` dans le schéma Zod (`.refine(…)`) plutôt que de laisser Drizzle recevoir un `.set()` vide.

### 3.9 Supprimer

```ts
async remove(hubId: string): Promise<boolean> {
  const deleted = await this.db
    .delete(hub)
    .where(eq(hub.id, hubId))
    .returning({ id: hub.id });

  return deleted.length > 0;
}
```

- Le repository renvoie `false`, le service en fait une 404.
- Vérifier le `onDelete` des tables enfants : avec `restrict`, la suppression d'un hub qui a des membres est **toujours refusée** (erreur `23503`). Une table de liaison comme `hubUser` est souvent en `cascade` (voir [drizzle.md](drizzle.md)).

---

## 4. Jointures

| Jointure | Garde les lignes sans correspondance ? | Type des colonnes jointes |
| --- | --- | --- |
| `innerJoin` | Non | Celui du schéma (`string`) |
| `leftJoin` | Oui, avec des `null` | Nullable (`string \| null`) |

- Si la clé étrangère est `.notNull()`, la ligne liée existe forcément : **`innerJoin`**.
- `leftJoin` seulement si la relation est vraiment optionnelle. Sinon, des `null` apparaissent partout dans les types.
- Comparer à une valeur d'enum (`'Valider'`) → joindre la table de référence et comparer son **nom**, pas l'**id** de la clé étrangère.

---

## 5. Côté service

```ts
async findOneById(userId: string, hubId: string): Promise<Hub> {
  const hub = await this.hubsRepository.findOneById(userId, hubId);
  if (!hub) {
    throw new NotFoundException('Hub not found');
  }
  return hub;
}

async update(userId: string, hubId: string, dto: UpdateHubDto): Promise<Hub> {
  const role = await this.hubsRepository.findUserRoleForHub(userId, hubId);
  if (!role) {
    throw new NotFoundException('Hub not found'); // pas membre : on ne révèle pas que le hub existe
  }
  if (role !== HUB_ROLE.ADMIN) {
    throw new ForbiddenException(); // membre, mais sans le droit
  }

  const updated = await this.hubsRepository.update(hubId, dto);
  if (!updated) {
    throw new NotFoundException('Hub not found'); // supprimé entre-temps
  }
  return updated;
}
```

| Situation | Exception | Code |
| --- | --- | --- |
| Rien trouvé, ou ressource d'un autre user | `NotFoundException` | 404 |
| Membre, mais sans le droit | `ForbiddenException` | 403 |
| Doublon (Postgres `23505`) ou enfant qui bloque (`23503`) | `ConflictException` | 409 |
| Données de référence manquantes (rôle, statut) | `InternalServerErrorException` | 500 |

- Exceptions **de `@nestjs/common`** uniquement (`…Exception`). `NotFoundError` vient de `rxjs` et donne une 500.
- **404 plutôt que 403** pour une ressource d'un autre user : un 403 confirmerait que l'id existe.
- Un service qui ne fait que transmettre n'a pas besoin d'`async`/`await` : `return this.repo.findAll(…)`.

---

## 6. Schéma : les pièges vus

- **Clé étrangère = même type que la colonne visée.** `uuid` vers un `uuid`, jamais `text` ni `integer`. TypeScript ne voit rien, mais Postgres refuse la contrainte (et la jointure plante avec `operator does not exist: text = uuid`).
- **Ids** : `uuid` pour les ids générés par la base (`primaryId()`), `text` pour les ids fournis par une librairie (ex. hash SHA-256 des refresh tokens).
- **`text` plutôt que `varchar`** : mêmes performances dans Postgres. La longueur se valide dans Zod, ou avec `varchar(n)` si c'est une vraie règle métier.
- **Unicité d'une table de liaison** : sans contrainte unique sur `(hubId, userId)`, un user peut être membre deux fois du même hub.

---

## 7. Pièges d'auto-import

Toujours vérifier **le paquet** proposé par l'éditeur.

| Nom | ❌ Mauvais paquet | ✅ Bon paquet |
| --- | --- | --- |
| `varchar`, `primaryKey` | `drizzle-orm/cockroach-core` | `drizzle-orm/pg-core` |
| `count` | `console` | `drizzle-orm` |
| `NotFoundError` | `rxjs` | `NotFoundException` de `@nestjs/common` |

---

## 8. Checklist avant de valider une méthode

- [ ] Le type de retour dit la vérité (`| undefined` si `const [row]`).
- [ ] Liste → `[]`, jamais `null`.
- [ ] Aucune exception HTTP dans le repository.
- [ ] `select(cols)` sans accolades en trop. Avec jointures, colonnes précisées.
- [ ] `innerJoin` si la clé étrangère est `.notNull()`.
- [ ] Filtre sur `userId` quand la ressource appartient à un user (IDOR).
- [ ] `update` / `delete` : `where` sur la table modifiée uniquement.
- [ ] `.limit(1)` pour un élément unique ou une existence.
- [ ] `orderBy` stable (avec l'id) pour une liste paginée.
- [ ] Imports vérifiés (section 7).
- [ ] Test d'intégration avec le cas « rien trouvé » et un cas limite (ex. membre en attente).
