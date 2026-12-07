import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from '../auth.service.js';
import { UsersService } from '../../../features/users/users.service.js';
import { TokenService } from '../../token/token.service.js';
import * as bcrypt from 'bcrypt';
import { User } from '../../../features/users/users.model..js';
import { UnauthorizedException } from '@nestjs/common';
import { AUTH_CONSTANTS } from '../auth.constants.js';

vi.mock('bcrypt', () => ({
  compare: vi.fn(),
  hash: vi.fn(),
}));

describe('AuthService', () => {
  let service: AuthService;

  const usersServiceMock = {
    findOneByEmailWithPassword: vi.fn(),
    isUsernameTaken: vi.fn(),
    isEmailTaken: vi.fn(),
    create: vi.fn(),
  };

  const tokenServiceMock = {
    generateAccessToken: vi.fn(),
    generateRefreshToken: vi.fn(),
    createRefreshToken: vi.fn(),
  };

  beforeEach(async () => {
    vi.resetAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: usersServiceMock },
        {
          provide: TokenService,
          useValue: tokenServiceMock,
        },
      ],
    }).compile();

    service = module.get(AuthService);
  });

  describe('signIn()', () => {
    const dto = {
      email: 'test@mail.com',
      password: 'password',
    };

    const accessToken = 'access-token';
    const refreshToken = 'refresh-token';

    const userInDb: User = {
      id: 1,
      username: 'test',
      email: dto.email,
      password: 'hashed-password',
      createdAt: new Date('2026-01-01'),
    };

    it('should return the safe user and both tokens', async () => {
      // ARRANGE -> on fait les mocks
      usersServiceMock.findOneByEmailWithPassword.mockResolvedValue(userInDb);
      vi.mocked(bcrypt.compare).mockResolvedValue(true as never);
      tokenServiceMock.generateAccessToken.mockResolvedValue(accessToken);
      tokenServiceMock.generateRefreshToken.mockResolvedValue(refreshToken);

      // ACT
      const result = await service.signIn(dto);

      // ASERT
      expect(result).toStrictEqual({
        user: { id: 1, username: 'test', email: dto.email },
        accessToken,
        refreshToken,
      });

      expect(bcrypt.compare).toHaveBeenCalledWith(
        dto.password,
        userInDb.password,
      );
      expect(tokenServiceMock.createRefreshToken).toHaveBeenCalledWith(
        userInDb.id,
        refreshToken,
      );
      expect(usersServiceMock.findOneByEmailWithPassword).toHaveBeenCalledWith(
        dto.email,
      );
      expect(tokenServiceMock.generateAccessToken).toHaveBeenLastCalledWith(
        userInDb.id,
      );
    });

    it('should throw UnauthorizedError when bad password', async () => {
      usersServiceMock.findOneByEmailWithPassword.mockResolvedValue(userInDb);
      vi.mocked(bcrypt.compare).mockResolvedValue(false as never);

      const promise = service.signIn(dto);

      await expect(promise).rejects.toThrow(UnauthorizedException);
      await expect(promise).rejects.toThrow('invalid credentials');
      expect(tokenServiceMock.generateAccessToken).not.toHaveBeenCalled();
      expect(tokenServiceMock.generateRefreshToken).not.toHaveBeenCalled();
      expect(tokenServiceMock.createRefreshToken).not.toHaveBeenCalled();
    });

    it('should reject an unknown email even if the password comparison succeeds', async () => {
      usersServiceMock.findOneByEmailWithPassword.mockResolvedValue(undefined);
      vi.mocked(bcrypt.compare).mockResolvedValue(true as never);

      const promise = service.signIn(dto);

      await expect(promise).rejects.toThrow(UnauthorizedException);
      await expect(promise).rejects.toThrow('invalid credentials');
      // on test qu'on utilise bien le DUMMY_HASH
      expect(bcrypt.compare).toHaveBeenCalledExactlyOnceWith(
        dto.password,
        AUTH_CONSTANTS.DUMMY_HASH,
      );
      expect(tokenServiceMock.generateAccessToken).not.toHaveBeenCalled();
      expect(tokenServiceMock.generateRefreshToken).not.toHaveBeenCalled();
      expect(tokenServiceMock.createRefreshToken).not.toHaveBeenCalled();
    });

    it('should propagate the database error when the session cannot be created', async () => {
      usersServiceMock.findOneByEmailWithPassword.mockResolvedValue(userInDb);
      vi.mocked(bcrypt.compare).mockResolvedValue(true as never);
      tokenServiceMock.generateAccessToken.mockResolvedValue(accessToken);
      tokenServiceMock.generateRefreshToken.mockResolvedValue(refreshToken);

      const dbError = new Error('connection refused');
      tokenServiceMock.createRefreshToken.mockRejectedValue(dbError);

      const promise = service.signIn(dto);

      await expect(promise).rejects.toBe(dbError);
    });
  });
});
