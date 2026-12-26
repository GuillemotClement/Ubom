import { cleanup } from '@testing-library/react';
import { afterAll, afterEach, beforeAll } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { server } from './server';

beforeAll(() => server.listen({ onUnhandledFrame: 'error' }));

// vide le DOM après chaque test
afterEach(() => {
  cleanup(); // vide le DOM après chaque tests
  server.resetHandlers(); // supprime les reponses ajoute au test
});

afterAll(() => server.close());
