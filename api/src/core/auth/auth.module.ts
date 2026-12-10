import { Module } from '@nestjs/common';
import { UsersModule } from '../../features/users/users.module.js';
import { AuthController } from './auth.controller.js';
import { CredentialsService } from './credentials.service.js';
import { JwtAuth } from './jwt-auth.provider.js';
import { DrizzleRefreshTokenStore } from './drizzle-refresh-token.store.js';

@Module({
  imports: [
    UsersModule,
  ],
  controllers: [AuthController],
  providers: [
    JwtAuth,
    CredentialsService,
    DrizzleRefreshTokenStore,
  ],
})
export class AuthModule {}
