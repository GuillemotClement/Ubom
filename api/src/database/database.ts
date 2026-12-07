import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

/**
 * Instance Drizzle injecter dans les repository -> pas d'utilisation des relation drizzle
 */
export type DrizzleDB = NodePgDatabase;
