import type { Hub } from "./hub.schema";

interface HubMember {
  email: string;
  addedAt: Date;
  updatedAt: Date;
  status: string;
  role: string;
}

export interface HubDetail extends Hub {
  role: string;
  status: string;
  isOwner: boolean;
  isPrincipal: boolean;
  members: HubMember[];
  invitationKey: string;
}
