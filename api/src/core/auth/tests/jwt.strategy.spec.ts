import { ConfigService } from '@nestjs/config';
import { JwtStrategy, extractAccessToken } from '../strategy/jwt.strategy.js';
import { Env } from '../../../config/config.js';

describe('JwtStrategy', () => {
  let strategy: JwtStrategy;

  beforeEach(() => {
    // Pas besoin de TestingModule : une seule dépendance, appelée une fois dans le constructeur
    const configMock = {
      get: vi.fn().mockReturnValue('test-secret'),
    } as unknown as ConfigService<Env, true>;
    strategy = new JwtStrategy(configMock);
  });

  describe('validate()', () => {
    it('should map the JWT subject to the request user', async () => {
      const result = await strategy.validate({ sub: 42 });

      expect(result).toStrictEqual({ userId: 42 });
    });
  });

  describe('extractAccessToken()', () => {
    it('should return the token from the cookies.access_token', () => {
      const request = {
        cookies: {
          access_token: 'access-token',
        },
      };

      expect(extractAccessToken(request)).toBe('access-token');
    });

    it('should return null when access_token cookie is missing', () => {
      const request = { cookies: { refresh_token: 'refresh-token' } };

      expect(extractAccessToken(request)).toBeNull();
    });

    it('should return null when the request has no cookies', () => {
      expect(extractAccessToken({})).toBeNull();
    });
  });
});
