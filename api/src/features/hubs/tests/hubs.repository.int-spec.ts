import { Pool } from 'pg';
import { DrizzleDB } from '../../../database/database.js';
import { inject } from 'vitest';
import { drizzle } from 'drizzle-orm/node-postgres';
import { sql } from 'drizzle-orm';

describe('HubsRepository (integration', () => {
  let pool: Pool; // ressource -> c'est le test qui l'ouvre et le ferme
  let db: DrizzleDB; // ce que le repository reçoit
  let repository: HubsRepository;

  beforeAll(() => {
    // Pas de Nest : on instancie le repository avec une vraie connexion
    pool = new Pool({ connectionString: inject('databaseUrl') });
    db = drizzle({ client: pool });
    repository = new HubsRepository(db);
  });

  beforeEach(async () => {
    await db.execute(
      sql`TRUNCATE user_session, users RESTART IDENTITY CASCADE`,
    );
  });

  afterAll(async () => {
    await pool.end();
  });
});
