import type { User } from '../auth.schema';

export const buildUser = (overrides: Partial<User> = {}): User => ({
  id: crypto.randomUUID(),
  email: 'user-default@mail.com',
  createdAt: new Date('2026-12-17T19:53:13.598Z'),
  updatedAt: new Date('2026-12-17T19:53:13.598Z'),
  emailVerified: false,
  role: 'user',
  ...overrides,
});
