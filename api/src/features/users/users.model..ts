import { usersTable } from '../../database/schema/users.js';

// user complete for interne usage
export type User = typeof usersTable.$inferSelect;

// user for response -> without password
export type UserResponse = Omit<User, 'password'>;

// user for creation
export type UserInsert = typeof usersTable.$inferInsert;
