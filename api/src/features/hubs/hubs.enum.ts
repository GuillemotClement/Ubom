import { pgEnum } from 'drizzle-orm/pg-core';

// INFO: définis les valeurs possible dans la colonne de la table avec Drizzle
export const hubUserRoleEnum = pgEnum('role', ['member', 'administrator']);
export const hubUserStatusEnum = pgEnum('status', [
  'waiting',
  'validate',
  'refused',
]);

export type HUB_USER_ROLE = (typeof hubUserRoleEnum.enumValues)[number];
export type HUB_USER_STATUS = (typeof hubUserStatusEnum.enumValues)[number];
