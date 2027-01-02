import {
  boolean,
  pgTable,
  text,
  timestamp,
  unique,
  uniqueIndex,
  uuid,
} from 'drizzle-orm/pg-core';
import { users } from './users.js';
import { createdAt, primaryId, updatedAt } from '../drizzle-utils.js';
import { sql } from 'drizzle-orm';
import {
  hubUserRoleEnum,
  hubUserStatusEnum,
} from '../../features/hubs/hubs.enum.js';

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
    role: hubUserRoleEnum('role').notNull().default('member'),
    status: hubUserStatusEnum('status').notNull().default('waiting'),
    isPrincipal: boolean('is_principal').default(false).notNull(),
    isOwner: boolean('is_owner').notNull(), // indique qui est le propriétaire
    submitedAt: createdAt('submited_at').defaultNow(), // date de la demande pour rejoindre
    updatedAt: updatedAt(),
    joinedAt: timestamp('joined_at', { withTimezone: true, mode: 'date' }), // date ou user a été valider dans le foyer
  },
  // contrainte -> une demande d'user par foyer
  (table) => [
    unique().on(table.userId, table.hubId),
    // contrainte partiel -> un user ne peut avoir qu'un foyer isPrincipal
    uniqueIndex('hub_user_one_principal_per_user')
      .on(table.userId)
      .where(sql`${table.isPrincipal} = true`),
  ],
);
