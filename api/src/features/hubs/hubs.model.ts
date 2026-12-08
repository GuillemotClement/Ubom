import {
  hub,
  hubRole,
  hubStatus,
  hubUser,
} from '../../database/schema/hubs.js';

export type HubSelect = typeof hub.$inferSelect;

export type HubInsert = typeof hub.$inferInsert;

export type HubRoleSelect = typeof hubRole.$inferSelect;
export type HubRoleInsert = typeof hubRole.$inferInsert;

export type HubStatusInsert = typeof hubStatus.$inferInsert;
export type HubStatusSelect = typeof hubStatus.$inferSelect;

export type HubUserInsert = typeof hubUser.$inferInsert;
export type HubUserSelect = typeof hubUser.$inferSelect;

export type HubStatusValue = 'En attente' | 'Valider' | 'Refuser';
export type HubRoleValue = 'Membre' | 'Administrateur';
