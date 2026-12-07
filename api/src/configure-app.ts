import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Env } from './config/config.js';
import { ConfigService } from '@nestjs/config';
import cookieParser from 'cookie-parser';

export function configureApp(app: INestApplication): void {
  const config = app.get<ConfigService<Env, true>>(ConfigService);

  app.setGlobalPrefix('/api');
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.enableCors({
    origin: config.get('FRONTEND_ORIGIN', { infer: true }),
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  });
  // app.use(cookieParser(config.get('JWT_SECRET', { infer: true })));
  app.use(cookieParser());
}
