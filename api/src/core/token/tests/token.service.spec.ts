import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { HttpAdapterHost } from '@nestjs/core';
import { InternalServerErrorException } from '@nestjs/common';
import { TokenService } from '../token.service.js';
import { TokenRepository } from '../token.repository.js';
import { User } from '../../../features/users/users.model..js';
import { AUTH_CONSTANTS } from '../../auth/auth.constants.js';

describe('TokenService', () => {
  let service: TokenService;

  // DEFINTION DES MOCKS
  // le mock expose uniquement ce que le service appelle
  const jwtServiceMock = {
    signAsync: vi.fn(),
  };
  const httpAdapterMock = {
    setCookie: vi.fn(),
  };
  const adapterHostMock = {
    httpAdapter: httpAdapterMock,
  };
  const tokenRepositoryMock = {
    createRefreshToken: vi.fn(),
  };

  // AVANT CHAQUE -> on prépare et on nettoie
  beforeEach(async () => {
    vi.resetAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TokenService,
        { provide: JwtService, useValue: jwtServiceMock },
        { provide: TokenRepository, useValue: tokenRepositoryMock },
        {
          provide: HttpAdapterHost,
          useValue: adapterHostMock,
        },
      ],
    }).compile();

    service = module.get(TokenService);
  });

  // TESTS
  describe('generateAccessToken()', () => {
    it('should be sign JWT with userId and return', async () => {
      // ARRANGE
      const user = { id: 42 } as User;
      jwtServiceMock.signAsync.mockResolvedValue('signed-jwt');

      // ACT
      const result = await service.generateAccessToken(user.id);

      // ASSERT
      expect(result).toBe('signed-jwt');
      expect(jwtServiceMock.signAsync).toHaveBeenCalledWith(
        { sub: 42 },
        { expiresIn: AUTH_CONSTANTS.ACCESS_TOKEN_TTL_SECONDS },
      );
    });
  });

  describe('generateRefreshToken()', () => {
    it('should be return token hex 128 caracteres', async () => {
      const token = await service.generateRefreshToken();
      expect(token).toHaveLength(128);
      expect(token).toMatch(/^[0-9a-f]+$/);
    });

    it('should be return random token', async () => {
      const result = await service.generateRefreshToken();
      const result2 = await service.generateRefreshToken();

      expect(result).not.toBe(result2);
    });
  });

  describe('hashToken', () => {
    const token = 'abc';

    it('should be return hash from token', async () => {
      const result = service.hashToken(token);
      expect(result).not.toBe(token);
    });

    it('should be return same hash with one token', async () => {
      const hashedTokenFirst = service.hashToken(token);
      const hashedTokenSecond = service.hashToken(token);

      expect(hashedTokenFirst).toBe(hashedTokenSecond);
    });

    it('format should be sha-256', () => {
      const refValue =
        'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';
      const hashedToken = service.hashToken(token);

      expect(hashedToken).toBe(refValue);
    });
  });

  describe('generateExpiredDateForRefreshToken()', () => {
    beforeEach(() => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date('2026-01-01T00:00:00.000Z'));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('should return the date 30 days after now', () => {
      const result = service.generateExpiredDateForRefreshToken();

      expect(result).toEqual(new Date('2026-01-31T00:00:00.000Z'));
    });
  });

  describe('createRefreshToken', () => {
    const userId = 1;
    const refreshToken = 'raw-refresh-token';

    it('should save the hashed token (never the raw one) and return the created row', async () => {
      const insertedRow = {
        id: 1,
        userId,
        hashedToken: 'any-hash',
        createdAt: new Date('2026-01-01T00:00:00.000Z'),
        expiredAt: new Date('2026-01-31T00:00:00.000Z'),
      };
      tokenRepositoryMock.createRefreshToken.mockResolvedValue(insertedRow);

      const result = await service.createRefreshToken(userId, refreshToken);

      expect(result).toBe(insertedRow);
      expect(tokenRepositoryMock.createRefreshToken).toHaveBeenCalledOnce();
      expect(tokenRepositoryMock.createRefreshToken).toHaveBeenCalledWith(
        userId,
        service.hashToken(refreshToken),
        expect.any(Date),
      );
      expect(tokenRepositoryMock.createRefreshToken).not.toHaveBeenCalledWith(
        userId,
        refreshToken,
        expect.anything(),
      );
    });

    it('should propagate the error when the repository rejects', async () => {
      const dbError = new Error('db down');
      tokenRepositoryMock.createRefreshToken.mockRejectedValue(dbError);

      const promise = service.createRefreshToken(userId, refreshToken);

      await expect(promise).rejects.toBe(dbError);
    });

    it('should throw InternalServerErrorException when the repository returns no row', async () => {
      tokenRepositoryMock.createRefreshToken.mockResolvedValue(null);

      const promise = service.createRefreshToken(userId, refreshToken);

      await expect(promise).rejects.toBeInstanceOf(
        InternalServerErrorException,
      );
    });
  });

  describe('sendTokens()', () => {
    const res = {}; // objet opaque : le service ne fait que le transmettre
    const accessToken = 'access-jwt';
    const refreshToken = 'raw-refresh-token';

    it('should set exactly two cookies', () => {
      service.sendTokens(res, accessToken, refreshToken);

      expect(httpAdapterMock.setCookie).toHaveBeenCalledTimes(2);
    });

    it('should set the access_token cookie (httpOnly, path /, 15 min)', () => {
      service.sendTokens(res, accessToken, refreshToken);

      expect(httpAdapterMock.setCookie).toHaveBeenCalledWith(
        res,
        'access_token',
        accessToken,
        {
          httpOnly: true,
          secure: true,
          sameSite: 'lax',
          maxAge: 15 * 60, //  15 minutes
          path: '/',
        },
      );
    });

    it('should set the refresh_token cookie (httpOnly, path /api/auth, 30 days)', () => {
      service.sendTokens(res, accessToken, refreshToken);

      expect(httpAdapterMock.setCookie).toHaveBeenCalledWith(
        res,
        'refresh_token',
        refreshToken,
        {
          httpOnly: true,
          secure: true,
          sameSite: 'lax',
          maxAge: 30 * 24 * 60 * 60, // 30 jours
          path: '/api/auth',
        },
      );
    });
  });

  // describe('generateTokens', () => {

  // Type	Ce que tu vérifies
  // ✅ Happy path	result.accessToken est exactement ce que renvoie signAsync (pas juste « la propriété existe »)
  // ✅	signAsync est appelé une fois, avec { sub: userId } et expiresIn
  // ✅	result.refreshToken fait 128 caractères hexadécimaux
  // ✅	Deux appels donnent deux refresh tokens différents
  // ⚠️ Cas limite	signAsync rejette → generateTokens rejette avec la même erreur

  //   it('should be return accessToken and refreshToken', async () => {
  //     const userId = 1;

  //     const result = await service.generateTokens(userId);

  //     expect(result).toHaveProperty('accessToken');
  //     expect(result).toHaveProperty('refreshToken');
  //     expect(service.generateAccessToken).toHaveBeenCalledWith(userId);
  //     expect(service.generateRefreshToken).toHaveBeenCalled();
  //   });
  // });

  // On ne teste pas Express ici : on remplace l'adapter HTTP par un mock
  // pour pouvoir inspecter les appels à setCookie.
  // const setCookie = vi.fn(); // permet d'exposer des methode mocker
  // const adapterHostMock = { httpAdapter: { setCookie } };

  // // permet de mocker les méthode du repository
  // const tokenRepositoryMock = {
  //   findByUserId: vi.fn(),
  //   deleteById: vi.fn(),
  // };

  // beforeEach(async () => {
  //   setCookie.mockReset(); // permet d'éviter de polluer le résultat des tests

  //   const module: TestingModule = await Test.createTestingModule({
  //     providers: [
  //       TokenService, // le vrai module tester
  //       // les mocks pour les dépendances.
  //       { provide: JwtService, useValue: {} },
  //       { provide: TokenRepository, useValue: {} },
  //       { provide: HttpAdapterHost, useValue: adapterHostMock },
  //     ],
  //   }).compile();
  //   service = module.get(TokenService);
  // });

  // EXEMPLE =================================
  // describer() => permet de rassembler des tests
  // it() => permet de faire le test
  // describe('TokenService', () => {
  //   describe('createRefreshToken', () => {
  //     it('stocke le hash du token, pas le token en clair', ...);
  //     it('fixe expiredAt à 30 jours', ...);
  //   });
  // });

  // ======================================

  // describe('sendTokens', () => {
  //   const res = {}; // objet réponse opaque : le service ne fait que le transmettre
  //   const accessToken = 'access-token-value';
  //   const refreshToken = 'refresh-token-value';

  //   it('envoie exactement deux cookies', () => {
  //     service.sendTokens(res, accessToken, refreshToken);

  //     expect(setCookie).toHaveBeenCalledTimes(2);
  //   });

  //   it("envoie le cookie access_token avec la bonne config", () => {
  //     service.sendTokens(res, accessToken, refreshToken);

  //     expect(setCookie).toHaveBeenCalledWith(res, 'access_token', accessToken, {
  //       httpOnly: true,
  //       secure: true,
  //       sameSite: 'lax',
  //       maxAge: AUTH_CONSTANTS.ACCESS_TOKEN_TTL_MS,
  //       path: AUTH_CONSTANTS.ACCESS_TOKEN_PATH,
  //     });
  //   });

  //   it('envoie le cookie refresh_token avec la bonne config', () => {
  //     service.sendTokens(res, accessToken, refreshToken);

  //     expect(setCookie).toHaveBeenCalledWith(
  //       res,
  //       'refresh_token',
  //       refreshToken,
  //       {
  //         httpOnly: true,
  //         secure: true,
  //         sameSite: 'lax',
  //         maxAge: AUTH_CONSTANTS.REFRESH_TOKEN_TTL_MS,
  //         path: AUTH_CONSTANTS.REFRESH_TOKEN_PATH,
  //       },
  //     );
  //   });
  // });
});
