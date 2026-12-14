import { timestamp, uuid } from 'drizzle-orm/pg-core';

export const at = (name: string) =>
  timestamp(name, { withTimezone: true, mode: 'date' });

export const primaryId = () => uuid('id').primaryKey().defaultRandom();

export const createdAt = (name: string = 'created_at') =>
  timestamp(name, { withTimezone: true, mode: 'date' }).notNull().defaultNow();

export const updatedAt = (name: string = 'updated_at') =>
  timestamp(name, { withTimezone: true, mode: 'date' })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date());
