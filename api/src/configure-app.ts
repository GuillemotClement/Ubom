import { INestApplication, StandardSchemaValidationPipe } from '@nestjs/common';
import { Env } from './config.js';
import { ConfigService } from '@nestjs/config';
import cookieParser from 'cookie-parser';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export function configureApp(app: INestApplication): void {
  const config = app.get<ConfigService<Env, true>>(ConfigService);

  app.useSecurityHeaders();
  app.enableShutdownHooks();

  app.setGlobalPrefix('/api');
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  app.enableCors({
    origin: config.get('FRONTEND_ORIGIN', { infer: true }),
  });
  app.use(cookieParser());

  // SWAGGER
  const document = new DocumentBuilder()
    .setTitle('Notes API')
    .setVersion('1.0')
    .addBearerAuth()
    .addSecurityRequirements('bearer')
    .build();
  SwaggerModule.setup('docs', app, () =>
    SwaggerModule.createDocument(app, document),
  );
}
