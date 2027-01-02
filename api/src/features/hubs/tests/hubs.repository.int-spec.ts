import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { inject } from 'vitest';
import { HubsRepository } from '../hubs.repository.js';
import { users } from '../../../database/schema/users.js';
import { buildHub } from './hub.factory.js';
import { hub, hubUser } from '../../../database/schema/hubs.js';
import { HubUserSelect } from '../hubs.model.js';

describe('HubRepository', () => {
  // url provient du conteneur lancé par global-setup.ts
  const pool = new Pool({ connectionString: inject('databaseUrl') });
  const db = drizzle({ client: pool });
  const repository = new HubsRepository(db);

  // chaque test part de tables vide
  beforeEach(async () => {
    await pool.query('TRUNCATE hub_user, hub, users CASCADE');
  });

  afterAll(() => pool.end());

  const insertUser = async (email = 'user@test.com'): Promise<string> => {
    const [user] = await db
      .insert(users)
      .values({ email, passwordHash: 'hash' })
      .returning({ id: users.id });
    return user.id;
  };

  const insertHub = async (): Promise<string> => {
    const [created] = await db
      .insert(hub)
      .values(buildHub())
      .returning({ id: hub.id });
    return created.id;
  };

  describe('requestToJoin', () => {
    it('should insert a waiting request with role member', async () => {
      const userId = await insertUser();
      const hubId = await insertHub();

      // test de la méthode
      const created = await repository.requestToJoin(userId, hubId);

      // ASSERT
      expect(created).toBe(true);

      const rows = await db.select().from(hubUser);

      // INFO: satisfies permet de controler les valeurs de role et de status
      expect(rows).toHaveLength(1);
      expect(rows[0]).toMatchObject({
        userId,
        hubId,
        // utiliser le enum ?
        role: 'member',
        status: 'waiting',
        isOwner: false,
        joinedAt: null,
      } satisfies Partial<HubUserSelect>);
    });

    it('should create only one row when two requests are simultaneous', async () => {
      const userId = await insertUser();
      const hubId = await insertHub();

      // INFO: on lance les deux requêtes en meme temps
      // requestToJoin retourne True si elle créer la ligne et false si elle existait deja
      // Promise.all rassemble les deux reponses
      const results = await Promise.all([
        repository.requestToJoin(userId, hubId),
        repository.requestToJoin(userId, hubId),
      ]);

      // permet de vérifier qu'une des deux requete a retourner true et on verifie qu'on a bien une ligne retourner
      expect(results.filter(Boolean)).toHaveLength(1);
      // on verifie qu'une seule ligne existe en db
      expect(await db.select().from(hubUser)).toHaveLength(1);
    });
  });
});
