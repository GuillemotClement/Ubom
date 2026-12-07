import { inject } from 'vitest';

process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = inject('databaseUrl');
process.env.JWT_SECRET = 'test-jwt-secret-at-least-32-characters!!';
// process.env.COOKIE_SECRET = 'test-cookie-secret-at-least-32-chars!!';
process.env.FRONTEND_ORIGIN = 'http://localhost:4200';
