import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { fileURLToPath } from 'url';
import { DrizzleRefreshTokenStore } from '../src/core/auth/drizzle-refresh-token.store.js';
import { AuthenticationStorage } from '@nestjs/authentication';
import { authenticationStoreContract } from '@nestjs/authentication/testing';

// a real PostgrSQL with a pool, where parallel calls really race
const url = process.env.TEST_DATABASE_URL;

describe.skipIf(!url)('DrizzleRefreshTokenStore', () => {
  const pool = new Pool({ connectionString: url });
  const db = drizzle({ client: pool });

  beforeAll(async () => {
    await migrate(db, {
      migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)),
    });
  });

  afterAll(() => pool.end());

  // the store is an empty table, registered nonwhere: the suite build its own registry
  async function emptyStore() {
    await pool.query('TRUNCATE refresh_tokens');
    return {
      refreshTokens: new DrizzleRefreshTokenStore(
        db,
        new AuthenticationStorage(),
      ),
    };
  }

  for (const c of authenticationStoreContract(emptyStore, {
    contracts: ['refreshTokens'],
    concurrent: true,
  })) {
    it(c.name, c.run);
  }
});
