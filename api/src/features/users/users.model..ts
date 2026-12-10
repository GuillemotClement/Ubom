import { users } from '../../database/schema/users.js';

export type SafeUser = Omit<UserSelect, 'password'>;
export type UserSelect = typeof users.$inferSelect;
export type UserInsert = typeof users.$inferInsert;

export interface User {
  id: string;
  email: string;
  createdAt: Date;
}
