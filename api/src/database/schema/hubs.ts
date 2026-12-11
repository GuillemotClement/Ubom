import { boolean, integer, pgTable, text } from 'drizzle-orm/pg-core';
import { users } from './users.js';
import { createdAt, primaryId, updatedAt } from '../drizzle-utils.js';

export const hub = pgTable('hub', {
  id: primaryId(),
  name: text('name').notNull(),
  street: text('street').notNull(),
  city: text('city').notNull(),
  country: text('country').notNull(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const hubRole = pgTable('hub_role', {
  id: primaryId(),
  name: text('name').notNull().unique(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const hubStatus = pgTable('hub_status', {
  id: primaryId(),
  name: text('name').unique(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const hubUser = pgTable('hub_user', {
  id: primaryId(),
  hubId: text('hub_id')
    .notNull()
    .references(() => hub.id, { onDelete: 'restrict' }),
  // si je supprime mon compte, ma ligne dans le foyer est supprimer
  userId: text('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  hubRoleId: text('hub_role_id')
    .notNull()
    .references(() => hubRole.id, { onDelete: 'restrict' }),
  hubStatusId: integer('hub_status_id')
    .notNull()
    .references(() => hubStatus.id, { onDelete: 'restrict' }),
  isPrincipal: boolean('is_principal').default(false).notNull(),
  isOwner: boolean('is_owner').notNull(), // indique qui est le propriétaire
  addedAt: createdAt('add_at').defaultNow(),
  updatedAt: updatedAt(),
});
