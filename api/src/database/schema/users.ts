import { integer, pgTable, timestamp, varchar } from 'drizzle-orm/pg-core';

export const user = pgTable('users', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  email: varchar({ length: 200 }).unique().notNull(),
  username: varchar({ length: 100 }).unique().notNull(),
  password: varchar().notNull(),
  registeredAt: timestamp('registered_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type UserInsert = typeof user.$inferInsert;
export type UserSelect = typeof user.$inferSelect;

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
