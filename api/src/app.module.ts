import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DrizzleModule } from '@nestjs/drizzle';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Env, envSchema } from './config.js';
import { AuthModule } from './core/auth/auth.module.js';
import { minutes, ThrottlerModule } from '@nestjs/throttler';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthenticationModule } from '@nestjs/authentication';
import { createObserveModule } from '@nestjs/observe';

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
    AuthModule,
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
  ],
  // permet d'associer le controller au module
  controllers: [AppController],
  // permet de rendre le service injectable -> utiliser dans le constructor du controller
  providers: [AppService],
})
export class AppModule {}
