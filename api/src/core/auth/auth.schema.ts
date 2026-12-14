import { z } from 'zod';

export const signUpSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(120),
});
export type SignUpDto = z.infer<typeof signUpSchema>;

// Pas de règle de longueur minimale à la connexion : un mot de passe créé
// sous d'anciennes règles doit continuer à fonctionner.
export const signInSchema = z.object({
  email: z.email(),
  password: z.string().max(128),
});
export type SignInDto = z.infer<typeof signInSchema>;
