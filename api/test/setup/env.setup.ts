import { inject } from 'vitest';

process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = inject('databaseUrl');
// process.env.COOKIE_SECRET = 'test-cookie-secret-at-least-32-chars!!';
process.env.FRONTEND_ORIGIN = 'http://localhost:5173';
