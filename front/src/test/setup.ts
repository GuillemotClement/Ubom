import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import '@testing-library/jest-dom/vitest';

// vide le DOM après chaque test
afterEach(() => {
  cleanup();
});
