import { z } from "zod";

// export interface User {
//   id: string;
//   email: string;
//   createdAt: Date;
// }
export const userSchema = z.object({
  id: z.uuid(),
  email: z.email(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  emailVerified: z.boolean(),
  role: z.enum(["user", "admin"]),
});
export type User = z.infer<typeof userSchema>;

// LOGIN ============================================
export const loginSchema = z.object({
  email: z.email("Une email valide est requis"),
  password: z.string("Un mot de passe est requis"),
});
export type LoginDto = z.infer<typeof loginSchema>;

// REGISTER ======================================================================
export const registerSchema = z.object({
  email: z.email("Un email valide est requis"),
  password: z
    .string("Un mot de passe est requis")
    .min(8, { error: "Un mot de passe de 8 caractères minimum est attendu" })
    .max(120, { error: "120 caractères maximum" }),
});
export type RegisterDto = z.infer<typeof registerSchema>;
