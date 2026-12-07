import * as bcrypt from 'bcrypt';
import { AUTH_CONSTANTS } from '../auth.constants.js';

describe('AUTH_CONSTANTS', () => {
  it('should hash DUMMY_HASH with the same cost as real passwords', () => {
    // sinon, le temps de réponse d'un email inconnu trahit son inexistence
    expect(bcrypt.getRounds(AUTH_CONSTANTS.DUMMY_HASH)).toBe(
      AUTH_CONSTANTS.BCRYPT_ROUNDS,
    );
  });
});
