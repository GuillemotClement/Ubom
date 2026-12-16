import type { Hub } from "./hub.schema";

interface HubMember {
  email: string;
  addedAt: Date;
  updatedAt: Date;
}

export interface HubDetail extends Hub {
  role: string;
  status: string;
  isOwner: boolean;
  isPrincipal: boolean;
  members: HubMember[];
}
