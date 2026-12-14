import { AuthenticationStorage } from '@nestjs/authentication';
import { authenticationStoreContract } from '@nestjs/authentication/testing';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { DrizzleSessionStore } from '../src/core/auth/drizzle-session.store.js';

// Le test de contrat fourni par @nestjs/authentication, sur une vraie base
// PostgreSQL avec un pool : les appels parallèles se concurrencent vraiment.
describe('DrizzleSessionStore (contrat @nestjs/authentication)', () => {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const db = drizzle({ client: pool });

  afterAll(() => pool.end());

  // un store sur une table vide, enregistré dans un registre propre au test
  async function emptyStore() {
    await pool.query('TRUNCATE sessions');
    return {
      sessions: new DrizzleSessionStore(db, new AuthenticationStorage()),
    };
  }

  for (const c of authenticationStoreContract(emptyStore, {
    contracts: ['sessions'],
    concurrent: true,
  })) {
    it(c.name, c.run);
  }
});
