import { Module } from '@nestjs/common';
import { UsersModule } from '../../features/users/users.module.js';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Env } from '../../config.js';
import { APP_GUARD } from '@nestjs/core';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './strategy/jwt.strategy.js';
import { TokenModule } from '../token/token.module.js';
import { AUTH_CONSTANTS } from './auth.constants.js';
import { JwtAuthGuard } from './jwt-auth.guard.js';
import { SessionAuth } from './session-auth.provider.js';
import { CredentialsService } from './credentials.service.js';
import { JwtAuth } from './jwt-auth.provider.js';
import { DrizzleRefreshTokenStore } from './drizzle-refresh-token.store.js';

@Module({
  imports: [
    UsersModule,
    // PassportModule,
    // JwtModule.registerAsync({
    //   global: true,
    //   inject: [ConfigService],
    //   useFactory: (config: ConfigService<Env, true>) => ({
    //     secret: config.get('JWT_SECRET', { infer: true }),
    //     signOptions: { expiresIn: AUTH_CONSTANTS.ACCESS_TOKEN_TTL_SECONDS },
    //   }),
    // }),
    // TokenModule,
  ],
  controllers: [AuthController],
  providers: [
    // AuthService,
    // SessionAuth,
    JwtAuth,
    CredentialsService,
    DrizzleRefreshTokenStore,
    // {
    //   provide: APP_GUARD,
    //   useClass: JwtAuthGuard,
    // },
    // JwtStrategy,
  ],
  // exports: [AuthService],
})
export class AuthModule {}
