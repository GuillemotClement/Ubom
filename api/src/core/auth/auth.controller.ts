import {
  Body,
  Controller,
  Cookies,
  HttpCode,
  HttpStatus,
  Logger,
  Post,
  UnauthorizedException,
} from '@nestjs/common';

import { hours, minutes, SkipThrottle, Throttle } from '@nestjs/throttler';
import { CredentialsService } from './credentials.service.js';
import { Public, SignInService, TokenService } from '@nestjs/authentication';
import {
  type RefreshTokenDto,
  refreshTokenSchema,
  signInSchema,
  signUpSchema,
} from './auth.schema.js';
import { ApiSecurity } from '@nestjs/swagger';
import { SignInDto, SignUpDto } from './auth.dto.js';

@Controller('auth')
@Public() // les routes sont accessible sans auth
@ApiSecurity({})
export class AuthController {
  private readonly logger = new Logger(AuthController.name);

  constructor(
    private readonly credentialsService: CredentialsService,
    private readonly signInService: SignInService,
    // private readonly tokenService: TokenService,
  ) {}
  // TODO: use httpOnly for send token
  @Post('sign-up')
  @SkipThrottle({ account: true })
  @Throttle({ default: { limit: 10, ttl: hours(1) } })
  async signUp(@Body({ schema: signUpSchema }) body: SignUpDto) {
    const user = await this.credentialsService.register(
      body.email,
      body.password,
    );

    await this.signInService.signIn(user.id, { method: 'password' });
    return user;
    // const tokens = this.tokenService.issue(user.id, {
    //   method: 'password',
    //   claims: { amr: ['pwd'] },
    // });

    // return { user, tokens };

    // return this.tokenService.issue(user.id, {
    //   method: 'password',
    //   claims: { amr: ['pwd'] },
    // });
  }

  @Post('sign-in')
  @HttpCode(HttpStatus.OK)
  async signIn(@Body({ schema: signUpSchema }) body: SignInDto) {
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

  @Throttle({
    default: { limit: 30, ttl: minutes(15) },
    account: { limit: 5, ttl: minutes(5) },
  })
  @Post('token')
  @HttpCode(200)
  async token(@Body({ schema: signInSchema }) body: SignInDto) {
    const user = await this.credentialsService.verify(
      body.email,
      body.password,
    );
    if (!user) {
      this.logger.warn('Sign-in failed', { email: body.email });
      throw new UnauthorizedException('Invalid email or password');
    }
    return this.tokenService.issue(user.id, {
      method: 'password',
      claims: { amr: ['pwd'] },
    });
  }

  // And unknown, expired or reused refresh token gets a 401
  @Post('token/refresh')
  @HttpCode(200)
  refresh(@Body({ schema: refreshTokenSchema }) body: RefreshTokenDto) {
    return this.tokenService.refresh(body.refreshToken);
  }

  // signs the device out. Unknown tokens get the same answer, as in RFC 7009
  @Post('token/revoke')
  @HttpCode(204)
  async revoke(@Body({ schema: refreshTokenSchema }) body: RefreshTokenDto) {
    await this.tokenService.revoke(body.refreshToken);
  }
}
