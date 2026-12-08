import { CurrentUser } from '@nestjs/authentication';
import { Controller, Get } from '@nestjs/common';
import type { SafeUser } from './users.model..js';

@Controller('me')
export class MeController {
  @Get()
  me(@CurrentUser() user: SafeUser) {
    return user;
  }
}
