import { user } from '../../database/schema/users.js';

export type SafeUser = Omit<UserSelect, 'password'>;
export type UserSelect = typeof user.$inferSelect;
export type UserInsert = typeof user.$inferInsert;
