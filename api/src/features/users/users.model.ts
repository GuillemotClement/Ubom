import { roleEnum, users } from '../../database/schema/users.js';

export type UserSelect = typeof users.$inferSelect;
export type UserInsert = typeof users.$inferInsert;

export type Role = (typeof roleEnum.enumValues)[number];

/**
 * L'utilisateur tel qu'il circule dans l'application et part dans les réponses :
 * jamais le hash du mot de passe (il reste dans le repository).
 */
export type User = Omit<UserSelect, 'passwordHash'>;
