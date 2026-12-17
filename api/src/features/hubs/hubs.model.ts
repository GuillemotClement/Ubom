import {
  hub,
  hubRole,
  hubStatus,
  hubUser,
} from '../../database/schema/hubs.js';
import { HUB_ROLE, HUB_STATUS } from './hubs.enum.js';

export type Hub = typeof hub.$inferSelect;

export type HubInsert = typeof hub.$inferInsert;

export type HubRoleSelect = typeof hubRole.$inferSelect;
export type HubRoleInsert = typeof hubRole.$inferInsert;

export type HubStatusInsert = typeof hubStatus.$inferInsert;
export type HubStatusSelect = typeof hubStatus.$inferSelect;

export type HubUserInsert = typeof hubUser.$inferInsert;
export type HubUserSelect = typeof hubUser.$inferSelect;

export type HubStatusValue = 'En attente' | 'Valider' | 'Refuser';
export type HubRoleValue = 'Membre' | 'Administrateur';

export interface HubMember {
  email: string;
  addedAt: Date;
  updatedAt: Date;
  status: string;
  role: string;
}

export interface HubDetailByUser extends Hub {
  // members: HubMember[];
  role: HUB_ROLE;
  status: HUB_STATUS;
  isOwner: boolean;
  isPrincipal: boolean;
}

export interface HubDetail extends HubDetailByUser {
  members: HubMember[];
}
