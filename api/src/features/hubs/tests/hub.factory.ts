import { updatedAt } from '../../../database/drizzle-utils.js';
import { Hub } from '../hubs.model.js';

export const buildHub = (overrides: Partial<Hub> = {}): Hub => ({
  id: crypto.randomUUID(),
  name: 'Test Foyer',
  street: '5, Rue du test',
  city: 'TestCity',
  country: 'TestCountry',
  invitationKey: 'AbCdEf1234',
  createdAt: new Date('2026-12-17T19:53:13.598Z'),
  updatedAt: new Date('2026-12-17T19:53:13.598Z'),
  ...overrides,
});
