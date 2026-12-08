import z from 'zod';

export const createHubSchema = z.object({
  name: z.string().max(100).min(2),
  street: z.string().max(255).min(2),
  city: z.string().min(2).max(100),
  country: z.string().min(2).max(100),
});

export type CreateHubDto = z.infer<typeof createHubSchema>;
