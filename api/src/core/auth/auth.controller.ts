import {
  BadRequestException,
  Body,
  Controller,
  Cookies,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Res,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { SignInDto } from './dto/sign-in.dto.js';
import { Public } from './metadata.js';
import { SignUpDto } from './dto/sign-up.dto.js';
import { UserResponseDto } from '../../features/users/dto/user-response.dto.js';
import { HttpAdapterHost } from '@nestjs/core';
import { TokenService } from '../token/token.service.js';
import { AUTH_CONSTANTS } from './auth.constants.js';
import { minutes, Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { CredentialsService } from './credentials.service.js';
import { SignInOptions, SignInService } from '@nestjs/authentication';
import { signInSchema, signUpSchema } from './auth.schema.js';

export interface Cookies {
  access_token: string;
  refresh_token: string;
}

@Controller('auth')
export class AuthController {
  constructor(
    private readonly credentialsService: CredentialsService,
    private readonly signInService: SignInService,
    // private readonly authService: AuthService,
    // private readonly adapterHost: HttpAdapterHost,
    // private readonly tokenService: TokenService,
  ) {}

  @Post('sign-up')
  async signUp(@Body({ schema: signUpSchema }) body: SignUpDto) {
    const user = await this.credentialsService.register(
      body.email,
      body.username,
      body.password,
    );
    await this.signInService.signIn(user.id, { method: 'password' });
    return user;
  }

  @Post('sign-in')
  @HttpCode(HttpStatus.ACCEPTED)
  async signIn(@Body({ schema: signInSchema }) body: SignInDto) {
    const user = await this.credentialsService.verify(
      body.email,
      body.password,
    );
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const { session } = await this.signInService.signIn(user.id, {
      method: 'password',
    });
    return { mfaRequired: session.mfa === 'pending' };
  }

  // @HttpCode(HttpStatus.OK)
  // @Post('login')
  // @Public()
  // @UseGuards(ThrottlerGuard)
  // @Throttle({ default: { limit: 5, ttl: minutes(1) } })
  // async signIn(
  //   @Body() dto: SignInDto,
  //   @Res({ passthrough: true }) res: unknown,
  // ): Promise<UserResponseDto> {
  //   const result = await this.authService.signIn(dto);
  //   this.tokenService.sendTokens(res, result.accessToken, result.refreshToken);
  //   return result.user;
  // }

  // @HttpCode(HttpStatus.CREATED)
  // @Post('register')
  // @Public()
  // @UseGuards(ThrottlerGuard)
  // @Throttle({ default: { limit: 5, ttl: minutes(1) } })
  // async signUp(
  //   @Body() dto: SignUpDto,
  //   @Res({ passthrough: true }) res: unknown,
  // ): Promise<UserResponseDto> {
  //   const result = await this.authService.signUp(dto);
  //   this.tokenService.sendTokens(res, result.accessToken, result.refreshToken);
  //   return result.user;
  // }

  // @Post('logout')
  // @HttpCode(HttpStatus.OK)
  // @Public()
  // async signOut(
  //   @Res({ passthrough: true }) res: unknown,
  //   @Cookies() cookies: Cookies,
  // ) {
  //   if (!cookies.refresh_token) {
  //     throw new UnauthorizedException('No token find');
  //   }

  //   await this.tokenService.deleteRefreshTokenByHashedToken(
  //     cookies.refresh_token,
  //   );

  //   this.adapterHost.httpAdapter.clearCookie(res, 'access_token');
  //   this.adapterHost.httpAdapter.clearCookie(res, 'refresh_token', {
  //     path: AUTH_CONSTANTS.REFRESH_TOKEN_PATH,
  //   });
  // }

  // // TODO: séparer /me pour récupérer les infos user et /refresh pour gerer la rotation des token

  // @Get('me')
  // @Public()
  // async refresh(
  //   @Cookies() cookies: Cookies,
  //   @Res({ passthrough: true }) res: unknown,
  // ): Promise<UserResponseDto> {
  //   const refreshTokenFromCookie = cookies.refresh_token;
  //   if (!refreshTokenFromCookie) {
  //     throw new BadRequestException('cookies is empty');
  //   }

  //   const { user, accessToken, refreshToken } = await this.authService.refresh(
  //     refreshTokenFromCookie,
  //   );

  //   this.tokenService.sendAccessToken(res, accessToken);
  //   this.tokenService.sendRefreshToken(res, refreshToken);

  //   return user;
  // }
}
