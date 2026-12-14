import {
  CurrentUser,
  EmailVerificationService,
  Public,
} from '@nestjs/authentication';
import {
  BadRequestException,
  Body,
  ConflictException,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import type { User } from '../../features/users/users.model.js';

@Controller('auth/email')
export class EmailVerificationController {
  constructor(
    private readonly emailVerifcationService: EmailVerificationService,
  ) {}

  @Public()
  @Post('verify')
  @HttpCode(HttpStatus.OK)
  async verify(@Body('token') token: string) {
    const verified = await this.emailVerifcationService.verify(token);
    if (!verified) {
      throw new BadRequestException('Invalid or expired link');
    }
    return { email: verified.email, emailVerified: true };
  }

  @Post('verification')
  @HttpCode(HttpStatus.OK)
  async resend(@CurrentUser() user: User) {
    if (user.emailVerified) {
      throw new ConflictException('Email adresse is already verified');
    }
    await this.emailVerifcationService.send(user);
  }
}
