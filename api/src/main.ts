import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ConfigService } from '@nestjs/config';
import type { Env } from './config.js';
import { configureApp } from './configure-app.js';
import { ConsoleLogger } from '@nestjs/common';
import { NestNodeApplication, NodeAdapter } from '@nestjs/platform-node';

async function bootstrap() {
  const production = process.env.NODE_ENV === 'production';
  const app = await NestFactory.create<NestNodeApplication>(
    AppModule,
    new NodeAdapter(),
    {
      // instrument: ObserveInstrument, // TODO: voir pour l'observer
      logger: new ConsoleLogger({
        // one json object per line in production; readable text en dev
        json: production,
        // masks the props wherever they appear in logged object
        redact: ['password', 'authorization', 'accessToken', 'refreshToken'],
      }),
    },
  );

  configureApp(app);

  const config = app.get<ConfigService<Env, true>>(ConfigService);
  await app.listen(config.get('PORT', { infer: true }));
}

await bootstrap();
