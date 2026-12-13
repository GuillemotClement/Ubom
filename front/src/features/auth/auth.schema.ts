import { z } from "zod";

export interface User {
  id: string;
  email: string;
  createdAt: Date;
}

export const loginSchema = z.object({
  email: z.string().min(1),
  password: z.string().min(8),
});
export type LoginDto = z.infer<typeof loginSchema>;

// REGISTER ======================================================================
export const registerSchema = z.object({
  email: z
    .email("Un email valide est requis")
    .min(1, { error: "Email invalide" }),
  password: z
    .string("Un mot de passe est requis")
    .min(8, { error: "Un mot de passe de 8 caractères minimum est attendu" }),
});
export type RegisterDto = z.infer<typeof registerSchema>;
