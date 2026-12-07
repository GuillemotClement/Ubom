import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { drizzle } from 'drizzle-orm/node-postgres';
import type { TestProject } from 'vitest/node';
import { PostgreSqlContainer } from '@testcontainers/postgresql';

declare module 'vitest' {
  export interface ProvidedContext {
    databaseUrl: string;
  }
}

export default async function setup(project: TestProject) {
  // meme image que compose.yml: on test sur la version de prod
  const container = await new PostgreSqlContainer(
    'postgres:18.6-alpine',
  ).start();
  const databaseUrl = container.getConnectionUri();

  const db = drizzle(databaseUrl);
  await migrate(db, { migrationsFolder: './drizzle' });
  await db.$client.end();

  project.provide('databaseUrl', databaseUrl);

  // fonction teardown: appelée une fois à la fin du run
  return async () => {
    await container.stop();
  };
}
