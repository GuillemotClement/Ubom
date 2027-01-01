import { boolean, pgTable, text, unique, uuid } from 'drizzle-orm/pg-core';
import { users } from './users.js';
import { createdAt, primaryId, updatedAt } from '../drizzle-utils.js';
import { HUB_ROLE, HUB_STATUS } from '../../features/hubs/hubs.enum.js';

export const hub = pgTable('hub', {
  id: primaryId(),
  name: text('name').notNull(),
  street: text('street').notNull(),
  city: text('city').notNull(),
  country: text('country').notNull(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
  invitationKey: text('invitation_key').notNull().unique(),
});

export const hubRole = pgTable('hub_role', {
  id: primaryId(),
  // on utilise l'enum pour définir les valeurs possible
  name: text('name').$type<HUB_ROLE>().notNull().unique(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const hubStatus = pgTable('hub_status', {
  id: primaryId(),
  name: text('name').$type<HUB_STATUS>().notNull().unique(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const hubUser = pgTable(
  'hub_user',
  {
    id: primaryId(),
    hubId: uuid('hub_id')
      .notNull()
      .references(() => hub.id, { onDelete: 'restrict' }),
    // si je supprime mon compte, ma ligne dans le foyer est supprimer
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    hubRoleId: uuid('hub_role_id')
      .notNull()
      .references(() => hubRole.id, { onDelete: 'restrict' }),
    hubStatusId: uuid('hub_status_id')
      .notNull()
      .references(() => hubStatus.id, { onDelete: 'restrict' }),
    isPrincipal: boolean('is_principal').default(false).notNull(),
    isOwner: boolean('is_owner').notNull(), // indique qui est le propriétaire
    addedAt: createdAt('add_at').defaultNow(),
    updatedAt: updatedAt(),
  },
  (table) => [unique().on(table.userId, table.hubId)],
);
