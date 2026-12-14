import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Logger,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { Public, SignInService } from '@nestjs/authentication';
import { hours, minutes, SkipThrottle, Throttle } from '@nestjs/throttler';
import { ApiSecurity } from '@nestjs/swagger';
import { CredentialsService } from './credentials.service.js';
import {
  type SignInDto,
  signInSchema,
  type SignUpDto,
  signUpSchema,
} from './auth.schema.js';

/**
 * Inscription et connexion. SignInService crée la session et pose lui-même le
 * cookie httpOnly sur la réponse : aucun jeton ne passe dans le corps.
 */
@Controller('auth')
@Public()
@ApiSecurity({})
export class AuthController {
  private readonly logger = new Logger(AuthController.name);

  constructor(
    private readonly credentialsService: CredentialsService,
    private readonly signInService: SignInService,
  ) {}

  @Post('sign-up')
  @SkipThrottle({ account: true })
  @Throttle({ default: { limit: 10, ttl: hours(1) } })
  async signUp(@Body({ schema: signUpSchema }) body: SignUpDto) {
    const user = await this.credentialsService.register(
      body.email,
      body.password,
    );
    await this.signInService.signIn(user.id, { method: 'password' });
    // TODO: envoyer l'email de vérification quand @nestjs/mail sera configuré
    return user;
  }

  @Post('sign-in')
  @HttpCode(HttpStatus.OK)
  @Throttle({
    default: { limit: 30, ttl: minutes(15) },
    account: { limit: 5, ttl: minutes(5) },
  })
  async signIn(@Body({ schema: signInSchema }) body: SignInDto) {
    const user = await this.credentialsService.verify(
      body.email,
      body.password,
    );
    if (!user) {
      this.logger.warn('Sign-in failed');
      throw new UnauthorizedException('Invalid email or password');
    }
    await this.signInService.signIn(user.id, { method: 'password' });
    return user;
  }
}
