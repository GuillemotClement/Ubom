import type z from "zod";
import type { createHubSchema, hubSchema } from "./hub.schema";

export type Hub = z.infer<typeof hubSchema>;
export type CreateHubDto = z.infer<typeof createHubSchema>;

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
