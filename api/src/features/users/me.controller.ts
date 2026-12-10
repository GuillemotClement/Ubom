import { CurrentUser } from '@nestjs/authentication';
import { Controller, Get } from '@nestjs/common';
import type { SafeUser, User } from './users.model..js';

@Controller('me')
export class MeController {
  @Get()
  me(@CurrentUser() user: User) {
    return user;
  }
}
