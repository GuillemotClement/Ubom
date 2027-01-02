import { hub, hubUser } from '../../database/schema/hubs.js';
import { HUB_USER_ROLE, HUB_USER_STATUS } from './hubs.enum.js';

export type Hub = typeof hub.$inferSelect;

export type HubInsert = typeof hub.$inferInsert; 

export type HubUserInsert = typeof hubUser.$inferInsert;
export type HubUserSelect = typeof hubUser.$inferSelect;

export type HubStatusValue = 'En attente' | 'Valider' | 'Refuser';
export type HubRoleValue = 'Membre' | 'Administrateur';

export interface HubMember {
  userId: string;
  email: string;
  submitedAt: Date;
  joinedAt: Date;
  updatedAt: Date;
  role: HUB_USER_ROLE;
  status: HUB_USER_STATUS;
}

export interface HubDetailByUser extends Hub {
  // members: HubMember[];
  role: HUB_USER_ROLE;
  status: HUB_USER_STATUS;
  isOwner: boolean;
  isPrincipal: boolean;
}

export interface HubDetail extends HubDetailByUser {
  members: HubMember[];
}
