import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { createHash, randomBytes } from 'node:crypto';
import { UserSessionSelect } from '../../database/schema/users.js';
import { TokenRepository } from './token.repository.js';
import { HttpAdapterHost } from '@nestjs/core';
import { AUTH_CONSTANTS } from '../auth/auth.constants.js';

@Injectable()
export class TokenService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly tokenRepository: TokenRepository,
    private readonly adapterHost: HttpAdapterHost,
  ) {}

  async generateAccessToken(userId: number): Promise<string> {
    // on passe l'id de l'user dans le payload present dans le token JWT
    const payload = {
      sub: userId,
    };

    // on retourne le token signer
    return this.jwtService.signAsync(payload, {
      expiresIn: AUTH_CONSTANTS.ACCESS_TOKEN_TTL_SECONDS,
    });
  }

  async generateRefreshToken(): Promise<string> {
    return randomBytes(64).toString('hex');
  }

  /**
   * Retourne le token hashed
   * @param token le refresh token generer
   * @returns
   */
  hashToken(token: string) {
    // createHash => créer l'objet pour le calcul
    // updatE() => donne la donnée a hacher
    // digest() => termine le calcul et retourne le resultat
    return createHash('sha256').update(token).digest('hex');
  }

  async findByHashedToken(token: string) {
    return await this.tokenRepository.findByHashedToken(token);
  }

  /**
   * Génère la date d'expiration du refresh token
   * @returns
   */
  generateExpiredDateForRefreshToken(): Date {
    const from = Date.now();
    return new Date(from + AUTH_CONSTANTS.REFRESH_TOKEN_TTL_MS);
  }

  async createRefreshToken(
    userId: number,
    refreshToken: string,
  ): Promise<UserSessionSelect> {
    const expiredAt = this.generateExpiredDateForRefreshToken();
    const hashedToken = this.hashToken(refreshToken);

    const result = await this.tokenRepository.createRefreshToken(
      userId,
      hashedToken,
      expiredAt,
    );

    if (!result) {
      throw new InternalServerErrorException('failed to create refresh token');
    }

    return result;
  }

  async destroyRefreshToken(userId: number) {
    const token = await this.tokenRepository.findByUserId(userId);
    await this.tokenRepository.deleteById(token.id);
  }

  async deleteRefreshTokenByHashedToken(refreshToken: string) {
    const hashedToken = this.hashToken(refreshToken);
    await this.tokenRepository.deleteByHashedToken(hashedToken);
  }

  async deleteRefreshTokenByHashedTokenWithHashInside(refreshToken: string) {
    await this.tokenRepository.deleteByHashedToken(refreshToken);
  }

  sendTokens(res: unknown, accessToken: string, refreshToken: string) {
    this.sendAccessToken(res, accessToken);
    this.sendRefreshToken(res, refreshToken);
  }

  sendAccessToken(res: unknown, accessToken: string) {
    this.adapterHost.httpAdapter.setCookie(res, 'access_token', accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      maxAge: AUTH_CONSTANTS.ACCESS_TOKEN_TTL_SECONDS,
      path: AUTH_CONSTANTS.ACCESS_TOKEN_PATH,
    });
  }

  sendRefreshToken(res: unknown, refreshToken: string) {
    this.adapterHost.httpAdapter.setCookie(res, 'refresh_token', refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      maxAge: AUTH_CONSTANTS.REFRESH_TOKEN_TTL_SECONDS,
      path: AUTH_CONSTANTS.REFRESH_TOKEN_PATH,
    });
  }

  async rotateRefreshToken(
    oldHashedToken: string,
    userId: number,
    newHashedToken: string,
    expiredAt: Date,
  ) {
    // TODO: hash the token here
    return this.tokenRepository.rotateRefreshToken(
      oldHashedToken,
      userId,
      newHashedToken,
      expiredAt,
    );
  }
}
