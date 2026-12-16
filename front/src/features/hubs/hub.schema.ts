import { z } from "zod";

export const hubSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  street: z.string(),
  city: z.string(),
  country: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export type Hub = z.infer<typeof hubSchema>;

export const createHubSchema = z.object({
  name: z
    .string("Un nom est attendu")
    .min(1, { error: "Deux caractères minimum" })
    .max(100, { error: "100 caractères maximum" }),
  street: z
    .string("Une rue est attendu")
    .min(1, { error: "Deux caractères minimum" })
    .max(200, { error: "200 caractères maximum" }),
  city: z
    .string("Une ville est attendu")
    .min(1, { error: "Deux caractères minimum" })
    .max(100, { error: "100 caractères maximum" }),
  country: z
    .string("Un pays est attendu")
    .min(1, { error: "Deux caractères minimum" })
    .max(100, { error: "100 caractères maximum" }),
});
export type CreateHubDto = z.infer<typeof createHubSchema>;
