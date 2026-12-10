import {
  integer,
  pgTable,
  timestamp,
  varchar,
  uuid,
  text,
  boolean,
  jsonb,
  index,
} from 'drizzle-orm/pg-core';

const at = (name: string) =>
  timestamp(name, { withTimezone: true, mode: 'date' });

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const refreshTokens = pgTable(
  'refresh_tokens',
  {
    id: text('id').primaryKey(),
    familyId: text('family_id').notNull(),
    userId: text('user_id').notNull(),
    createdAt: at('created_at').notNull(),
    expiredAt: at('expired_at').notNull(),
    familyExpiresAt: at('family_expires_at').notNull(),
    usedAt: at('used_at'),
    // a family is revoked when any of its tokens is.
    revoked: boolean('revoked').notNull().default(false),
    claims: jsonb('claims').$type<Record<string, unknown>>(),
  },
  (table) => [
    index('refresh_tokens_family_id_idx').on(table.familyId),
    index('refresh_tokens_user_id_idx').on(table.userId),
    index('refresh_tokens_family_expires_at_idx').on(table.familyExpiresAt),
  ],
);

// old ===============================

// export const user = pgTable('users', {
//   id: integer().primaryKey().generatedAlwaysAsIdentity(),
//   email: varchar({ length: 200 }).unique().notNull(),
//   username: varchar({ length: 100 }).unique().notNull(),
//   password: varchar().notNull(),
//   registeredAt: timestamp('registered_at', { withTimezone: true })
//     .notNull()
//     .defaultNow(),
// });

// export type UserInsert = typeof user.$inferInsert;
// export type UserSelect = typeof user.$inferSelect;

// export const userRole = pgTable('users_role', {
//   id: integer().primaryKey().generatedAlwaysAsIdentity(),
//   name: varchar({ length: 50 }).notNull().unique(),
// });

// export const usersTable = pgTable('users', {
//   id: integer().primaryKey().generatedAlwaysAsIdentity(),
//   username: varchar({ length: 100 }).unique().notNull(),
//   email: varchar({ length: 200 }).unique().notNull(),
//   password: varchar().notNull(),
//   createdAt: timestamp('created_at', { withTimezone: true })
//     .notNull()
//     .defaultNow(),
// });

// export const userSessionTable = pgTable('user_session', {
//   id: integer().primaryKey().generatedAlwaysAsIdentity(),
//   userId: integer('user_id').notNull(),
//   hashedToken: varchar('hashed_token').notNull(),
//   createdAt: timestamp('created_at', { withTimezone: true })
//     .defaultNow()
//     .notNull(),
//   expiredAt: timestamp('expired_at', { withTimezone: true }).notNull(),
// });

// export type UserSessionSelect = typeof userSessionTable.$inferSelect;
// export type UserSessionInsert = typeof userSessionTable.$inferInsert;
