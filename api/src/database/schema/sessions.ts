import { index, jsonb, pgTable, text } from 'drizzle-orm/pg-core';
import { at } from '../drizzle-utils.js';

// Sessions navigateur de @nestjs/authentication (cookie httpOnly __Host-sid).
// `id` est le SHA-256 du jeton du cookie : le jeton lui-même n'est jamais stocké.
// `user_id` est en text, sans clé étrangère : la bibliothèque manipule des ids
// en string, et son test de contrat utilise des ids qui ne sont pas des uuid.
// La suppression d'un compte passe par SessionService.revokeAll().
export const sessions = pgTable(
  'sessions',
  {
    id: text('id').primaryKey(),
    userId: text('user_id').notNull(),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
    lastActiveAt: at('last_active_at').notNull(),
    mfa: text('mfa', { enum: ['pending', 'verified'] }),
    metadata: jsonb('metadata').$type<Record<string, unknown>>(),
  },
  (table) => [
    index('sessions_user_id_idx').on(table.userId),
    index('sessions_expires_at_idx').on(table.expiresAt),
  ],
);
