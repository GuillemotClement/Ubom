import { varchar } from 'drizzle-orm/cockroach-core';
import {
  boolean,
  integer,
  pgTable,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';
import { users } from './users.js';

export const hub = pgTable('hub', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 100 }).notNull(),
  street: varchar().notNull(),
  city: varchar({ length: 100 }).notNull(),
  country: varchar({ length: 100 }).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const hubRole = pgTable('hub_role', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 50 }).notNull().unique(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const hubStatus = pgTable('hub_status', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 50 }).unique(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const hubUser = pgTable('hub_user', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  hubId: integer('hub_id')
    .notNull()
    .references(() => hub.id, { onDelete: 'restrict' }),
  // si je supprime mon compte, ma ligne dans le foyer est supprimer
  userId: text('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  hubRoleId: integer('hub_role_id')
    .notNull()
    .references(() => hubRole.id, { onDelete: 'restrict' }),
  addedAt: timestamp('addedAt', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
  hubStatusId: integer('hub_status_id')
    .notNull()
    .references(() => hubStatus.id, { onDelete: 'restrict' }),
  isPrincipal: boolean('is_principal').default(false).notNull(),
  isOwner: boolean('is_owner').notNull(), // indique qui est le propriétaire
});
