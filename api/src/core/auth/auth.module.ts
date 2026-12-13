import { Module } from '@nestjs/common';
import { UsersModule } from '../../features/users/users.module.js';
import { AuthController } from './auth.controller.js';
import { CredentialsService } from './credentials.service.js';
import { JwtAuth } from './jwt-auth.provider.js';
import { DrizzleRefreshTokenStore } from './drizzle-refresh-token.store.js';
import { SessionAuth } from './sesssion-auth.provider.js';
import { SessionsController } from './sessions.controller.js';

@Module({
  imports: [UsersModule],
  controllers: [AuthController, SessionsController],
  providers: [
    JwtAuth,
    CredentialsService,
    DrizzleRefreshTokenStore,
    SessionAuth,
  ],
})
export class AuthModule {}
