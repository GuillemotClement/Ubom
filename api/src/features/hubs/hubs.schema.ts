import z from 'zod';

const name = z.string().trim().min(1).max(100);
const street = z.string().trim().min(1).max(200);
const city = z.string().trim().min(1).max(100);
const country = z.string().trim().min(1).max(100);

export const createHubSchema = z.object({
  name,
  street,
  city,
  country,
});

export type CreateHubDto = z.infer<typeof createHubSchema>;

//  UPDATE ===============================
// partial() permet d'update uniquement ce qui est envoyer. Les champs null ne sont pas update.
// si un champ contient une valeur vide, cela bloque car on ajoute min(1) dans le schema
export const updateHubSchema = z
  .object({ name, street, city, country })
  .partial();

export type UpdateHubDto = z.infer<typeof updateHubSchema>;

// LIST ============================================
export const listHubsQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});
export type listHubsQuery = z.infer<typeof listHubsQuerySchema>;

// FIND BY INVITATION KEY
export const invitationKeySchema = z.string().regex(/^[A-Za-z0-9]{10}$/);

export const requestToJoinSchema = z.string();

export const setPrincipalHubSchema = z.string();

// TODO: add type for response to RequestToJoin 
