import { z } from 'zod';

export const hubStatusSchema = z.enum(['En attente', 'Valider', 'Refuser']);

export const hubRoleSchema = z.enum(['Membre', 'Administrateur']);

export const hubSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  street: z.string(),
  city: z.string(),
  country: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  isPrincipal: z.boolean(),
  role: hubRoleSchema,
  status: hubStatusSchema,
  isOwner: z.boolean(),
});

export const createHubSchema = z.object({
  name: z
    .string('Un nom est attendu')
    .min(1, { error: 'Deux caractères minimum' })
    .max(100, { error: '100 caractères maximum' }),
  street: z
    .string('Une rue est attendu')
    .min(1, { error: 'Deux caractères minimum' })
    .max(200, { error: '200 caractères maximum' }),
  city: z
    .string('Une ville est attendu')
    .min(1, { error: 'Deux caractères minimum' })
    .max(100, { error: '100 caractères maximum' }),
  country: z
    .string('Un pays est attendu')
    .min(1, { error: 'Deux caractères minimum' })
    .max(100, { error: '100 caractères maximum' }),
});

// TODO: change HubDetail and HubMember with zod schema
export type Hub = z.infer<typeof hubSchema>;
export type CreateHubDto = z.infer<typeof createHubSchema>;

export interface HubMember {
  email: string;
  addedAt: Date;
  updatedAt: Date;
  status: HubStatus;
  role: HubRole;
}

export interface HubDetail extends Hub {
  members: HubMember[];
  invitationKey: string;
}

export type HubStatus = z.infer<typeof hubStatusSchema>;
export type HubRole = z.infer<typeof hubRoleSchema>;

export const hubPreviousSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  owner: z.string(),
  members: z.number(),
});
export type HubPrevious = z.infer<typeof hubPreviousSchema>;
