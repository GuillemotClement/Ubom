import { boolean, pgEnum, pgTable, text } from 'drizzle-orm/pg-core';
import { createdAt, primaryId, updatedAt } from '../drizzle-utils.js';

export const roleEnum = pgEnum('role', ['user', 'admin']);

export const users = pgTable('users', {
  id: primaryId(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
  emailVerified: boolean('email_verified').default(false).notNull(),
  role: roleEnum('role').notNull().default('user'),
});
