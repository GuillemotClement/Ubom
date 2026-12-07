# Workflow TDD – Backend (NestJS)

Décidé le 2026-12-03. Approche **double boucle** (*outside-in*) : on part du comportement vu par le client, puis on descend couche par couche.

---

## 1. Le principe

```
┌── Boucle externe : E2E ─────────────────────────────────────────┐
│  🔴 J'écris le comportement attendu côté client (rouge)          │
│                                                                  │
│   ┌── Boucle interne : couche par couche, en descendant ─────┐  │
│   │  Controller   🔴 unitaire    → 🟢 code minimal → 🔵 refactor │
│   │  Service      🔴 unitaire    → 🟢 code minimal → 🔵 refactor │
│   │  Repository   🔴 intégration → 🟢 code minimal → 🔵 refactor │
│   └───────────────────────────────────────────────────────────┘  │
│                                                                  │
│  🟢 Le test E2E passe : la fonctionnalité est terminée          │
└──────────────────────────────────────────────────────────────────┘
```

- **Boucle externe** : dit **quoi** faire (point de vue client) et **quand c'est fini**.
- **Boucle interne** : dit **comment** le faire, avec des tests rapides.

### Pourquoi commencer par l'extérieur

- On n'écrit que le code nécessaire : chaque couche découvre ce dont elle a besoin dans la couche du dessous.
- Les mocks deviennent des **spécifications** : mocker `authService.signOut` dans le test du controller, c'est décider de sa signature avant de l'écrire.
- Critère de fin objectif : le test E2E est vert.

L'approche inverse (*inside-out* : repository → service → controller) convient quand le cœur du problème est dans les données (schéma complexe, requête délicate).

---

## 2. Les règles

1. **Voir le test échouer d'abord**, et pour la **bonne raison** (une assertion, pas une erreur d'import). Un test jamais vu rouge ne prouve rien.
2. **🟢 = le code minimal**, même naïf. La qualité vient à l'étape 🔵.
3. **🔵 Refactor uniquement quand tout est vert**, sans ajouter de comportement.
4. **On ne descend pas plus bas que nécessaire** : si le service n'a rien à changer, la boucle interne s'arrête au controller.
5. **Un commit par cycle complet** : l'historique raconte la construction de la fonctionnalité.

---

## 2 bis. Avancer couche par couche sans être bloqué

Chaque couche est testée avec la couche du dessous **mockée** : le controller n'a pas besoin d'un service implémenté, seulement d'une **méthode qui existe**.

### Le mock définit le contrat

Le test du controller décide de ce que le service **doit** offrir :

```ts
const projectsServiceMock = {
  findAllByUser: vi.fn(), // nom et usage décidés ici
};
projectsServiceMock.findAllByUser.mockResolvedValue([project]);
```

Le besoin de la couche du dessus dessine l'API de la couche du dessous.

### Le seul prérequis : que ça compile

On crée une **coquille vide** dans la couche du dessous :

```ts
@Injectable()
export class ProjectsService {
  async findAllByUser(userId: number): Promise<Project[]> {
    throw new Error('Not implemented');
  }
}
```

Si on oublie de l'implémenter, l'E2E le signale (500).

### Déroulé et état des tests (exemple : `GET /api/projects`)

| Étape | Action | Unit. controller | Unit. service | Intég. repo | E2E |
|---|---|---|---|---|---|
| 1 | Test E2E : 200 + projets de l'utilisateur | — | — | — | 🔴 404 |
| 2 | Test du controller (service mocké) + coquille du service | 🔴 | — | — | 🔴 404 |
| 3 | Route dans le controller | 🟢 | — | — | 🔴 **500** |
| 4 | Test du service (repo mocké) + coquille du repo | 🟢 | 🔴 | — | 🔴 500 |
| 5 | Implémentation du service | 🟢 | 🟢 | — | 🔴 500 |
| 6 | Test d'intégration du repo + schéma + implémentation | 🟢 | 🟢 | 🟢 | 🟢 **200** |

**L'erreur de l'E2E est la jauge de progression** :
- 404 : la route n'existe pas ;
- 500 : la route existe, une couche plus bas manque ;
- 200 : terminé.

### Commits

- Sur une **branche de fonctionnalité**, l'E2E peut rester rouge pendant quelques commits.
- **Un commit par couche au vert** (étapes 3, 5, 6).
- **La PR n'est mergée que quand tout est vert**, E2E compris (garanti par la CI). Règle : la branche peut être rouge, `main` jamais.
- Option plus stricte : `it.fails(...)` sur l'E2E (attendu en échec, devient rouge s'il passe), retiré à l'étape 6.

### Le piège à éviter

Ne pas implémenter tout le service « pour avancer » puis écrire les tests après coup :
- le mock du controller ne servirait plus à **concevoir** l'API du service, il ne ferait que la recopier ;
- on risque d'écrire du code dont aucune couche du dessus n'a besoin.

---

## 3. Quel test à quel niveau ?

La question à se poser : **qui porte la règle que je veux vérifier ?**

| Niveau | Fichiers | Ce qu'on mocke | Ce qu'on vérifie |
|---|---|---|---|
| Unitaire service | `src/**/tests/*.spec.ts` | Repositories, autres services | La logique métier, chemin par chemin |
| Unitaire controller | `src/**/tests/*.spec.ts` | Services, guards (`overrideGuard`) | L'orchestration : appels, valeur renvoyée, erreurs propagées |
| Unitaire DTO / guard / stratégie | `src/**/tests/*.spec.ts` | Presque rien (`new` direct) | Validation, décision d'accès, extraction |
| Intégration | `src/**/tests/*.int-spec.ts` | Rien : vrai PostgreSQL (Testcontainers) | Nos requêtes, le schéma, les contraintes, les transactions, la concurrence |
| E2E | `test/*.e2e-spec.ts` | Rien : app complète + vraie base | Ce que reçoit le client : statut, body, cookies, guards, validation |

### Ce qui ne se teste **pas** à un niveau donné

- **Unitaire controller** : les décorateurs (`@HttpCode`, `@Throttle`, `@Public`, `ValidationPipe`). Appeler la méthode directement ne les exécute pas → E2E.
- **DTO** : `whitelist` / `forbidNonWhitelisted` sont des options du `ValidationPipe`, pas du DTO → E2E.
- **Stratégie JWT** : JWT expiré, mal signé, absent → géré par `passport-jwt` → E2E.
- **Repository** : on ne teste pas Drizzle. Un CRUD d'une ligne sans logique (`findById`, `deleteById`) est couvert par l'E2E.
- **Jamais** de mock de Drizzle : on mocke le **repository** depuis le service.

---

## 4. Techniques par niveau (modèles dans le projet)

| Cible | Modèle | Technique clé |
|---|---|---|
| Service | `src/core/auth/tests/auth.service.spec.ts` | `Test.createTestingModule` + `{ provide: X, useValue: { m: vi.fn() } }` |
| Controller | `src/core/auth/tests/auth.controller.spec.ts` | Idem + `.overrideGuard(ThrottlerGuard).useValue({ canActivate: () => true })` |
| DTO | `src/core/auth/tests/sign-in.dto.spec.ts` | `plainToInstance` + `validate`, cas limites en `it.each` |
| Stratégie | `src/core/auth/tests/jwt.strategy.spec.ts` | `new JwtStrategy(configMock)`, extraire la logique pour la rendre testable |
| Guard | `src/core/auth/tests/jwt-auth.guard.spec.ts` | Vrai `Reflector` + fausses classes décorées, `vi.spyOn` sur le prototype parent |
| Repository | `src/features/users/tests/users.repository.int-spec.ts` | `new UsersRepository(drizzle(...))`, factory `buildUser()`, `TRUNCATE` en `beforeEach` |
| E2E | `test/auth.e2e-spec.ts` | `Test.createTestingModule({ imports: [AppModule] })` + `configureApp(app)` + Supertest |

### Pièges à retenir

- `vi.clearAllMocks()` dans `beforeEach` quand les mocks sont déclarés hors du `beforeEach`.
- `vi.restoreAllMocks()` dans `afterEach` après un `vi.spyOn` sur un prototype.
- `await expect(promise).rejects…` : sans le `await`, le test peut passer au vert à tort.
- `mockResolvedValue` / `mockRejectedValue` pour une méthode `async`.
- Ne pas recopier une valeur à la main dans l'assertion : la relire depuis les données du test (`authResult.refreshToken`).
- `Promise.allSettled` (et non `Promise.all`) pour tester la concurrence.
- E2E : toujours `configureApp(app)`, sinon pas de préfixe `/api`, pas de validation, pas de cookies.
- E2E : vider le stockage du throttler en `beforeEach`, sinon 429 dès le 6ᵉ login du fichier.

---

## 5. Le rythme au quotidien

| Moment | Commande | Fréquence |
|---|---|---|
| Boucle interne | `pnpm test:watch` | En continu |
| Fin d'une couche repository | `pnpm test:int` | Quelques fois par fonctionnalité |
| Fin de la fonctionnalité | `pnpm test:e2e` | Une fois, puis avant chaque commit |
| Avant de commiter | `pnpm typecheck && pnpm lint && pnpm test && pnpm test:int && pnpm test:e2e` | À chaque commit |

- `pnpm test:int` et `pnpm test:e2e` demandent que **Docker soit lancé** (Testcontainers).
- `typecheck` (`tsc --noEmit`) est indispensable : **Vitest ne vérifie pas les types**.

---

## 6. Exemple déroulé : création d'un projet (`POST /api/projects`)

### Hypothèses de l'exemple

Décisions encore ouvertes dans la todo (Lot 1), fixées ici pour avancer :
- Champs à la création : `name` (obligatoire, 100 caractères max), `description` (optionnelle), `dueDate` (optionnelle, `YYYY-MM-DD`).
- Le **statut** est hors de l'exemple (`pgEnum` ou `varchar` : décision ouverte).
- Le `userId` vient **du JWT**, jamais du body.
- La réponse ne contient **pas** `userId`.
- Règle métier : une échéance **dans le passé** est refusée (400).

---

### Étape 1 – 🔴 E2E : le comportement vu par le client

`test/projects.e2e-spec.ts` (setup identique à `auth.e2e-spec.ts`) :

```ts
describe('POST /api/projects', () => {
  const projectsUrl = '/api/projects';
  let authCookie: string;

  // Un utilisateur connecté avant chaque test
  beforeEach(async () => {
    const res = await request(app.getHttpServer())
      .post('/api/auth/register')
      .send(newUser)
      .expect(201);

    // 'access_token=eyJ...; Path=/; HttpOnly' → 'access_token=eyJ...'
    authCookie = getCookies(res).access_token.split(';')[0];
  });

  it('should create a project for the current user', async () => {
    const res = await request(app.getHttpServer())
      .post(projectsUrl)
      .set('Cookie', authCookie)
      .send({ name: 'Dashboard', description: 'Mon projet', dueDate: '2099-01-01' })
      .expect(201);

    // Le contrat exact : un champ en plus ou en moins → échec
    expect(res.body).toEqual({
      id: expect.any(Number),
      name: 'Dashboard',
      description: 'Mon projet',
      dueDate: '2099-01-01',
      createdAt: expect.any(String),
    });
  });

  it('should return 401 without authentication', async () => {
    await request(app.getHttpServer())
      .post(projectsUrl)
      .send({ name: 'Dashboard' })
      .expect(401);
  });
});
```

**Résultat : 🔴 404** (la route n'existe pas).

Cas E2E à ajouter ensuite : `name` vide → 400, `userId` dans le body → 400 (`forbidNonWhitelisted`), `dueDate` passée → 400.

---

### Étape 2 – 🔴 Controller : le mock dessine l'API du service

`src/features/projects/tests/projects.controller.spec.ts` :

```ts
describe('ProjectsController', () => {
  let controller: ProjectsController;

  const projectsServiceMock = {
    create: vi.fn(), // ← le contrat du service se décide ici
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module = await Test.createTestingModule({
      controllers: [ProjectsController],
      providers: [{ provide: ProjectsService, useValue: projectsServiceMock }],
    }).compile();
    controller = module.get(ProjectsController);
  });

  describe('create()', () => {
    const currentUser = { userId: 42 };
    const dto: CreateProjectDto = { name: 'Dashboard' };
    const project = { id: 1, name: 'Dashboard', description: null, dueDate: null, createdAt: new Date() };

    it('should create the project for the current user', async () => {
      projectsServiceMock.create.mockResolvedValue(project);

      const result = await controller.create(currentUser, dto);

      expect(projectsServiceMock.create).toHaveBeenCalledExactlyOnceWith(42, dto);
      expect(result).toStrictEqual(project);
    });
  });
});
```

Ce test décide que le service expose `create(userId, dto)` et que le controller transmet l'id **de l'utilisateur connecté**.

Pour que ça compile :

**DTO** – `dto/create-project.dto.ts`

```ts
export class CreateProjectDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @IsOptional()
  @IsDateString({ strict: true })
  dueDate?: string;
}
```

**Décorateur** – `src/core/auth/current-user.decorator.ts`

```ts
export interface AuthUser {
  userId: number;
}

// Lit req.user, rempli par JwtStrategy.validate()
export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthUser => ctx.switchToHttp().getRequest().user,
);
```

**Coquille du service**

```ts
@Injectable()
export class ProjectsService {
  async create(userId: number, dto: CreateProjectDto): Promise<Project> {
    throw new Error('Not implemented');
  }
}
```

**Résultat :** controller 🔴 · E2E 🔴 404.

---

### Étape 3 – 🟢 Controller : la route

```ts
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Post()
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateProjectDto) {
    return this.projectsService.create(user.userId, dto);
  }
}
```

- Pas de `@HttpCode` : 201 est le défaut d'un `POST`.
- Pas de `@Public()` : le guard JWT global protège la route.
- Créer `ProjectsModule` (`controllers`, `providers`) et l'importer dans `AppModule`. **Si l'E2E reste en 404, c'est que le module n'est pas déclaré.**

**Résultat :** controller 🟢 · E2E 🔴 **500** (`Not implemented`) → la route existe, une couche plus bas manque.

📦 Commit : `feat(projects): add POST /projects controller`

---

### Étape 4 – 🔴 Service : la règle métier

```ts
describe('ProjectsService', () => {
  let service: ProjectsService;

  const projectsRepositoryMock = {
    create: vi.fn(), // ← le contrat du repository se décide ici
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    // "Aujourd'hui" est figé : le test ne dépend pas de la date réelle
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-03T12:00:00Z'));

    const module = await Test.createTestingModule({
      providers: [
        ProjectsService,
        { provide: ProjectsRepository, useValue: projectsRepositoryMock },
      ],
    }).compile();
    service = module.get(ProjectsService);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('create()', () => {
    it('should persist the project for the given user', async () => {
      const dto = { name: 'Dashboard', dueDate: '2026-12-31' };
      const created = { id: 1, userId: 42, ...dto };
      projectsRepositoryMock.create.mockResolvedValue(created);

      const result = await service.create(42, dto);

      expect(projectsRepositoryMock.create).toHaveBeenCalledExactlyOnceWith({ ...dto, userId: 42 });
      expect(result).toBe(created);
    });

    it('should reject a due date in the past without persisting', async () => {
      const dto = { name: 'Dashboard', dueDate: '2026-12-02' };

      await expect(service.create(42, dto)).rejects.toThrow(BadRequestException);
      expect(projectsRepositoryMock.create).not.toHaveBeenCalled();
    });

    it.todo('should accept a due date equal to today');
  });
});
```

- **`vi.setSystemTime`** : un test qui dépend de « maintenant » doit figer le temps, sinon il échouera le jour où la date sera dépassée.
- Le `it.todo` teste la **limite exacte** (aujourd'hui) : c'est là que se cachent les erreurs `<` / `<=`.
- Coquille du repository : `create(data): Promise<Project> { throw new Error('Not implemented'); }`.

**Résultat :** service 🔴 · E2E 🔴 500.

---

### Étape 5 – 🟢 Service : le code minimal

```ts
async create(userId: number, dto: CreateProjectDto): Promise<Project> {
  const today = new Date().toISOString().slice(0, 10); // 'YYYY-MM-DD'
  if (dto.dueDate && dto.dueDate < today) {
    throw new BadRequestException('dueDate must not be in the past');
  }
  return this.projectsRepository.create({ ...dto, userId });
}
```

- Comparer deux chaînes `YYYY-MM-DD` fonctionne : l'ordre alphabétique est l'ordre chronologique.
- `toISOString()` est en **UTC** : entre minuit et 1 h à Paris, « aujourd'hui » vaut encore la veille. Acceptable pour un MVP, à noter.

**Résultat :** service 🟢 · E2E 🔴 500 (repository vide).

📦 Commit : `feat(projects): reject past due dates in ProjectsService`

---

### Étape 6 – 🔴🟢 Repository : schéma + intégration

**Schéma** – `src/database/schema/projects.ts`

```ts
export const projectsTable = pgTable(
  'projects',
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: integer('user_id')
      .notNull()
      .references(() => usersTable.id, { onDelete: 'cascade' }),
    name: varchar({ length: 100 }).notNull(),
    description: text(),
    dueDate: date('due_date', { mode: 'string' }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index('projects_user_id_idx').on(t.userId)],
);
```

Puis : export dans `schema/index.ts`, et `pnpm db:generate` pour la migration. `mode: 'string'` garde `'2026-12-31'` sans conversion en `Date` ni décalage horaire.

**Test d'intégration** – `src/features/projects/tests/projects.repository.int-spec.ts`

```ts
describe('ProjectsRepository (integration)', () => {
  let db: DrizzleDB;
  let repository: ProjectsRepository;
  let userId: number;

  beforeAll(() => {
    db = drizzle({ connection: inject('databaseUrl'), relations });
    repository = new ProjectsRepository(db);
  });

  beforeEach(async () => {
    await db.execute(sql`TRUNCATE projects, user_session, users RESTART IDENTITY CASCADE`);
    // À ce niveau, un INSERT direct suffit : on ne teste pas l'inscription
    const [user] = await db
      .insert(usersTable)
      .values({ email: 'test@mail.com', username: 'test', password: 'hash' })
      .returning();
    userId = user.id;
  });

  afterAll(async () => {
    await db.$client.end();
  });

  it('should persist the project with values generated by the database', async () => {
    const created = await repository.create({ userId, name: 'Dashboard', dueDate: '2026-12-31' });

    expect(created).toMatchObject({ id: 1, userId, name: 'Dashboard', dueDate: '2026-12-31', description: null });
    expect(created.createdAt).toBeInstanceOf(Date);
  });

  it('should reject a project for an unknown user', async () => {
    const error = await repository.create({ userId: 999, name: 'Orphan' }).catch((e: unknown) => e);

    expect(pgErrorCode(error)).toBe('23503'); // violation de clé étrangère
  });
});
```

Ces tests vérifient **le schéma** : format de `dueDate`, valeurs générées, clé étrangère (sans `.references(...)`, le second reste rouge).

**Implémentation**

```ts
async create(data: ProjectInsert): Promise<Project> {
  const [project] = await this.db.insert(projectsTable).values(data).returning();
  return project;
}
```

**Résultat :** intégration 🟢 · E2E 🔴, **mais plus en 500** :

```
- Expected
+ Received

  {
    "createdAt": "2026-12-03T18:42:00.000Z",
    "description": "Mon projet",
    "dueDate": "2099-01-01",
    "id": 1,
    "name": "Dashboard",
+   "userId": 1,
  }
```

Le `toEqual` strict a détecté un champ non prévu dans le contrat : le repository renvoie la ligne complète.

📦 Commit : `feat(projects): add projects schema and repository`

---

### Étape 7 – 🔴🟢 La réponse : retour au controller

Transformer l'entité en réponse HTTP est une responsabilité du **controller**. On remonte donc d'abord dans son test.

🔴 Test du controller :

```ts
it('should not expose the owner id', async () => {
  projectsServiceMock.create.mockResolvedValue({ ...project, userId: 42 });

  const result = await controller.create(currentUser, dto);

  expect(result).not.toHaveProperty('userId');
});
```

🟢 `ProjectResponseDto` (sur le modèle de `UserResponseDto`) :

```ts
export class ProjectResponseDto {
  id: number;
  name: string;
  description: string | null;
  dueDate: string | null;
  createdAt: Date;

  static from(project: Project): ProjectResponseDto {
    return {
      id: project.id,
      name: project.name,
      description: project.description,
      dueDate: project.dueDate,
      createdAt: project.createdAt,
    };
  }
}
```

```diff
   @Post()
-  create(@CurrentUser() user: AuthUser, @Body() dto: CreateProjectDto) {
-    return this.projectsService.create(user.userId, dto);
+  async create(@CurrentUser() user: AuthUser, @Body() dto: CreateProjectDto): Promise<ProjectResponseDto> {
+    const project = await this.projectsService.create(user.userId, dto);
+    return ProjectResponseDto.from(project);
   }
```

**Résultat : tout est 🟢**, E2E compris (201). Fonctionnalité terminée.

📦 Commit : `feat(projects): map project to response DTO`

---

### Bilan

| Étape | Controller | Service | Repo | E2E |
|---|---|---|---|---|
| 1 | — | — | — | 🔴 404 |
| 2 | 🔴 | — | — | 🔴 404 |
| 3 | 🟢 | — | — | 🔴 500 |
| 4 | 🟢 | 🔴 | — | 🔴 500 |
| 5 | 🟢 | 🟢 | — | 🔴 500 |
| 6 | 🟢 | 🟢 | 🟢 | 🔴 body (`+ userId`) |
| 7 | 🟢 | 🟢 | 🟢 | 🟢 201 |

- **Chaque couche a été conçue par la couche du dessus** : `create(userId, dto)` est né du test du controller, `create(data)` du repository est né du test du service.
- **L'E2E a guidé chaque étape** : 404 (route), 500 (couche manquante), diff (contrat), 201 (terminé).
- **L'étape 7 n'était pas prévue** : c'est l'E2E qui l'a révélée. Le workflow réagit à ce que les tests découvrent, il ne suit pas un plan figé.

### Exercices

1. Cas E2E restants : `name` vide → 400, `userId` dans le body → 400, `dueDate` passée → 400. Lequel vient du DTO, lequel du `ValidationPipe`, lequel du service ?
2. Factoriser la création de l'app et la connexion d'un utilisateur, partagées par `auth.e2e-spec.ts` et `projects.e2e-spec.ts`.
3. Le `TRUNCATE` du repository liste `projects` explicitement : est-ce nécessaire, vu le `CASCADE` et la clé étrangère ?

---

## 7. Workflow de commit

### La règle : on commite quand on revient au vert

Pas un commit par test, mais un commit **à chaque retour au vert**. Le test et le code qui le fait passer partent dans le **même** commit.

| Moment du cycle | Commit ? | Pourquoi |
|---|---|---|
| 🔴 Test écrit, rouge | ❌ Non | Le code ne fonctionne pas : un commit rouge casse `git bisect` et la CI |
| 🟢 Code minimal, vert | ✅ Oui | Test + implémentation = une unité cohérente |
| 🔵 Refactor, toujours vert | ✅ Oui, **séparé** | Change la structure sans changer le comportement : facile à relire |

### Pourquoi pas de commit rouge

- **`git bisect`** teste les commits un par un pour retrouver celui qui a introduit un bug : un commit rouge « exprès » le fait se tromper.
- **Lisibilité** : chaque commit doit pouvoir être compris seul. « Ajoute un test qui échoue » n'est pas une unité de travail, « ajoute la règle X et son test » en est une.

### Appliqué à l'exemple des projets (section 6)

| Étape | État | Commit |
|---|---|---|
| 1 – E2E | 🔴 404 | ❌ |
| 2 – Test du controller + coquille du service | 🔴 | ❌ |
| 3 – Route du controller | 🟢 unitaire | ✅ `feat(projects): add POST /projects controller` |
| 4 – Test du service + coquille du repository | 🔴 | ❌ |
| 5 – Implémentation du service | 🟢 unitaire | ✅ `feat(projects): reject past due dates in ProjectsService` |
| 6 – Schéma + repository | 🟢 intégration | ✅ `feat(projects): add projects schema and repository` |
| 7 – DTO de réponse | 🟢 tout, E2E compris | ✅ `feat(projects): map project to response DTO` |
| 🔵 Refactor éventuel | 🟢 tout | ✅ `refactor(projects): ...` |

Les tests rouges des étapes 1, 2 et 4 partent dans le commit de l'étape verte suivante.

### L'exception : l'E2E sur la branche

Pendant la boucle interne, l'E2E reste rouge sur plusieurs commits (404 → 500 → diff). C'est **toléré sur la branche de fonctionnalité**, car chaque commit est vert **à son niveau** (unitaire ou intégration).

Règle : **la branche peut avoir un E2E rouge, `main` jamais.** La CI le garantit au moment de la PR.

### Avant chaque commit

```bash
pnpm typecheck && pnpm lint && pnpm test
```

- Ajouter `pnpm test:int` si un repository ou le schéma a changé.
- L'E2E complet : en fin de fonctionnalité et en CI.
- Automatisé par les hooks Git (Husky, détail dans le README) :

  | Moment       | Hook         | Vérifie                                             |
  | ------------ | ------------ | --------------------------------------------------- |
  | `git commit` | `pre-commit` | format, lint, types des fichiers indexés            |
  | `git commit` | `commit-msg` | message Conventional Commits (commitlint)           |
  | `git push`   | `pre-push`   | tests unitaires des projets touchés par les commits |

- Les hooks ne remplacent pas la commande ci-dessus : le `pre-commit` ne lance pas les tests, et le typecheck de l'API y est désactivé tant que `dev` n'est pas au vert.
- Les tests d'intégration et l'E2E ne tournent pas dans les hooks (Docker, trop lents) : CI uniquement.

### Refactor et nouveau comportement : jamais dans le même commit

Si un cas limite manquant apparaît pendant un 🔵 refactor :
1. Terminer (ou annuler) le refactor et le commiter, tout vert.
2. Repartir sur un nouveau cycle 🔴 → 🟢 pour ce cas, avec son propre commit.

Un commit de refactor ne doit **jamais** changer le comportement : sinon, impossible de savoir à la relecture si un test a changé à cause de la restructuration ou à cause de la nouvelle règle.

### Messages de commit

Format [Conventional Commits](https://www.conventionalcommits.org/) (déjà utilisé dans le projet) :

| Type | Quand |
|---|---|
| `feat` | Nouveau comportement (test + code) |
| `fix` | Correction d'un bug (le test qui le reproduisait + le correctif) |
| `refactor` | Restructuration sans changement de comportement |
| `test` | Ajout de tests sur du code existant, sans le modifier |
| `chore` | Outillage, config, dépendances |

### Au moment du merge

- **Garder les commits** (conseillé ici) : l'historique raconte la construction couche par couche, une trace concrète de la méthode TDD à montrer en entretien.
- **Squash merge** : un seul commit par fonctionnalité sur `main`, plus simple mais sans le détail.

> Dans ce projet, les PR de fonctionnalité ciblent `dev`, pas `main` (voir section 8). Partout où les sections 2 bis et 7 disent « `main` ne reçoit jamais de rouge », lire « `dev` et `main` ».

---

## 8. Workflow de branches

### Les branches du projet

| Branche | Rôle | Qui y écrit |
|---|---|---|
| `main` | **Production uniquement** : chaque commit est une version livrée | PR `dev → main` (release) ou `hotfix/*` |
| `dev` | Branche d'intégration : base de tout le travail en cours, toujours verte | PR depuis les branches de fonctionnalité |
| `feat/*`, `fix/*`, `test/*`, `refactor/*`, `chore/*` | Une fonctionnalité ou un correctif, **courte durée** (1 à 3 jours) | Moi, en TDD |

La CI backend (`.github/workflows/ci_backend.yml`) tourne sur les PR vers `dev` **et** vers `main`.

### Le cycle d'une fonctionnalité

```
main  ──────────────────────────────●─────────── (release)
                                   /
dev   ──●──────────●──────────●───●─────────────
         \        /  \        /
          feat/9-create-project  feat/10-list-projects
```

1. Partir de `dev` à jour :
   ```bash
   git switch dev && git pull
   git switch -c feat/9-create-project
   ```
2. Workflow TDD (sections 1 à 6), un commit à chaque retour au vert (section 7).
3. Tout est vert localement → `git push -u origin feat/9-create-project` → **PR vers `dev`** avec `Closes #9`.
4. CI verte → merge dans `dev` → supprimer la branche.
5. Repartir de `dev` à jour pour la fonctionnalité suivante.

### Pas de branche d'intégration intermédiaire

Éviter `dev → feat/auth → feat/auth-login` :
- rien n'arrive dans `dev` tant que **toute** la sous-branche n'est pas finie ;
- les conflits s'accumulent pendant que `feat/auth` s'éloigne de `dev` ;
- la PR finale est trop grosse pour être relue.

Une branche = une fonctionnalité **mergeable seule**, qui laisse `dev` vert et cohérent.

### Mettre en production (release)

Quand `dev` contient un ensemble cohérent et vert :
1. PR **`dev → main`** : la CI repasse sur l'ensemble.
2. Merge, puis un tag de version : `git tag v0.2.0 && git push --tags`.
3. Le déploiement part de `main` (ou du tag).

`main` ne reçoit **jamais** de commit direct, ni de PR depuis une branche de fonctionnalité.

### Corriger un bug en production (hotfix)

Un bug sur `main` qui ne peut pas attendre la prochaine release :
1. `git switch main && git pull && git switch -c hotfix/login-500`
2. 🔴 Test qui reproduit le bug → 🟢 correctif (un commit `fix`).
3. PR **vers `main`** → merge → tag de version (`v0.2.1`).
4. **Reporter le correctif dans `dev`** (PR `main → dev`, ou cherry-pick), sinon la release suivante réintroduira le bug.

### Nommer les branches

Préfixe = type Conventional Commits, puis le numéro d'issue, puis un résumé court :

```
feat/9-create-project
fix/12-login-enumeration
test/auth-e2e
refactor/token-service-cookies
hotfix/login-500
```

### Si une fonctionnalité dépend d'une autre pas encore mergée

- **Attendre le merge** de la première (le plus simple, pousse à garder des PR petites).
- Ou **branches empilées** : la seconde part de la première, sa PR cible la première, puis on la refait pointer vers `dev` après le merge. Utile en équipe, superflu sur un projet perso.

### Découper un lot en PR

Chaque PR doit laisser `dev` vert et cohérent. Exemple pour le Lot 1 « API Projets » :

1. `chore/9-projects-schema` : schéma + migration + tests d'intégration du repository.
2. `feat/9-current-user` : décorateur `@CurrentUser()` + tests.
3. `feat/9-create-project` : `POST /projects` (l'exemple de la section 6).
4. `feat/9-list-projects` : `GET /projects` et `GET /projects/:id`.
5. `feat/9-update-delete-project` : `PATCH` et `DELETE`.
