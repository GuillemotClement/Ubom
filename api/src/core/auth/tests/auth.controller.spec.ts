import { Test, TestingModule } from '@nestjs/testing';
import { HttpAdapterHost } from '@nestjs/core';
import { AuthController } from '../auth.controller.js';
import { AuthService } from '../auth.service.js';
import { TokenService } from '../../token/token.service.js';
import { SignInDto } from '../dto/sign-in.dto.js';
import { UserResponseDto } from '../../../features/users/dto/user-response.dto.js';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { SignUpDto } from '../dto/sign-up.dto.js';

describe('AuthController', () => {
  let controller: AuthController;

  // 1. Des mocks minimaux : uniquement les méthodes que le controller appelle
  const authServiceMock = {
    signIn: vi.fn(),
    signUp: vi.fn(),
    refresh: vi.fn(),
  };

  const tokenServiceMock = {
    sendTokens: vi.fn(),
    sendAccessToken: vi.fn(),
    sendRefreshToken: vi.fn(),
    deleteRefreshTokenByHashedToken: vi.fn(),
  };

  // signIn ne s'en sert pas, mais le constructeur le demande : sans lui, compile() échoue
  const adapterHostMock = {
    httpAdapter: { clearCookie: vi.fn() },
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: AuthService, useValue: authServiceMock },
        { provide: TokenService, useValue: tokenServiceMock },
        { provide: HttpAdapterHost, useValue: adapterHostMock },
      ],
    })
      // on remplace le décorateur pour toujours laisser passer -> on ne test pas les décoorateurs sur cette couche
      .overrideGuard(ThrottlerGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get(AuthController);
  });

  describe('signIn()', () => {
    // Des données réutilisées par tous les tests du bloc
    const dto: SignInDto = { email: 'test@mail.com', password: 'password' };
    const user: UserResponseDto = {
      id: 1,
      username: 'test',
      email: 'test@mail.com',
    };
    const authResult = {
      user,
      accessToken: 'access-token',
      refreshToken: 'refresh-token',
    };

    it('should delegate to AuthService, send tokens and return the user', async () => {
      // Arrange
      authServiceMock.signIn.mockResolvedValue(authResult);
      const res = {}; // le controller ne lit jamais res : seule la référence compte

      // Act
      const result = await controller.signIn(dto, res);

      // Assert
      expect(authServiceMock.signIn).toHaveBeenCalledExactlyOnceWith(dto);
      expect(tokenServiceMock.sendTokens).toHaveBeenCalledExactlyOnceWith(
        res,
        'access-token',
        'refresh-token',
      );
      // échoue si l'objet contient des clé en plus
      expect(result).toStrictEqual(user);
    });

    it('should not expose tokens in the response body', async () => {
      authServiceMock.signIn.mockResolvedValue(authResult);

      const result = await controller.signIn(dto, {});

      expect(result).not.toHaveProperty('accessToken');
      expect(result).not.toHaveProperty('refreshToken');
    });

    it('should propagate the error and never send tokens when signIn failed', async () => {
      // prepare
      const error = new UnauthorizedException('invalid credentials');
      authServiceMock.signIn.mockRejectedValue(error);

      // act + assert
      await expect(controller.signIn(dto, {})).rejects.toBe(error);
      expect(tokenServiceMock.sendTokens).not.toHaveBeenCalled();
    });
  });

  describe('signUp()', () => {
    const dto: SignUpDto = {
      email: 'test@mail.com',
      password: 'password',
      username: 'test',
    };
    const user: UserResponseDto = {
      id: 1,
      username: 'test',
      email: 'test@mail.com',
    };
    const authResult = {
      user,
      accessToken: 'access-token',
      refreshToken: 'refresh-token',
    };

    it('should delegate to AuthService, send token and return the user', async () => {
      authServiceMock.signUp.mockResolvedValue(authResult);
      const res = {};

      const result = await controller.signUp(dto, res);

      expect(authServiceMock.signUp).toHaveBeenCalledExactlyOnceWith(dto);
      expect(tokenServiceMock.sendTokens).toHaveBeenCalledExactlyOnceWith(
        res,
        'access-token',
        'refresh-token',
      );

      expect(result).toStrictEqual(user);
    });

    it('should not expose thos tokens in body response', async () => {
      authServiceMock.signUp.mockResolvedValue(authResult);
      const result = await controller.signUp(dto, {});
      expect(result).not.toHaveProperty('accessToken');
      expect(result).not.toHaveProperty('refreshToken');
    });

    it('should propagate the error and never send tokens when failed', async () => {
      // prepare
      const error = new ConflictException('credentials already in use');
      authServiceMock.signUp.mockRejectedValue(error);

      // act + assert
      await expect(controller.signUp(dto, {})).rejects.toBe(error);
      expect(tokenServiceMock.sendTokens).not.toHaveBeenCalled();
    });
  });

  // TODO: test /logout

  // TODO: test /me

  // TODO: test /refresh
});
