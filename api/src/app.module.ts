import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DrizzleModule } from '@nestjs/drizzle';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Env, envSchema } from './config.js';
import { AuthModule } from './core/auth/auth.module.js';
import {
  minutes,
  normalizeIp,
  ThrottlerGuard,
  ThrottlerModule,
} from '@nestjs/throttler';
import { AppController } from './app.controller.js';
import { AuthenticationModule } from '@nestjs/authentication';
import { UsersModule } from './features/users/users.module.js';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { accountEmail } from './core/auth/account-email.js';
import { HealthModule } from './health/health.module.js';

@Module({
  imports: [
    // permet d'injecter la config avec une vérification et la rends dispo dans tout le projet
    ConfigModule.forRoot({
      isGlobal: true,
      validate: (config) => envSchema.parse(config),
    }),
    DrizzleModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<Env, true>) => ({
        drizzle,
        connection: config.get('DATABASE_URL', { infer: true }),
      }),
    }),
    // AuthModule,
    AuthenticationModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<Env, true>) => ({
        accessToken: {
          key: config.get('JWT_SECRET', { infer: true }),
          issuer: 'ubom-api',
          audience: 'ubom-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
    }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          name: 'default',
          ttl: minutes(1),
          limit: 5,
        },
      ],
    }),
    AuthenticationModule.forRoot({
      session: {
        absoluteTtl: '14d', //signed ou after 14 days
        idleTtl: '3d', // or after 3 days without request
      },
    }),
    UsersModule,
    AuthModule,
    ThrottlerModule.forRoot([
      { name: 'default', ttl: minutes(1), limit: 100 },
      {
        name: 'account',
        ttl: minutes(15),
        limit: 5,
        skipIf: (context) => !accountEmail(context.switchToHttp().getRequest()),
        getTracker: (req) => `${accountEmail(req)} | ${normalizeIp(req.ip)}`,
      },
    ]),
    HealthModule,
  ],
  // permet d'associer le controller au module
  controllers: [AppController],
  // permet de rendre le service injectable -> utiliser dans le constructor du controller
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    // AppService,
  ],
})
export class AppModule {}
