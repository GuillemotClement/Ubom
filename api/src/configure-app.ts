import { INestApplication, StandardSchemaValidationPipe } from '@nestjs/common';
import { Env } from './config.js';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export function configureApp(app: INestApplication): void {
  const config = app.get<ConfigService<Env, true>>(ConfigService);
  const frontendOrigins = config.get('FRONTEND_ORIGIN', { infer: true });

  app.useSecurityHeaders();
  // Refuse (403) les requêtes POST, PUT, PATCH, DELETE venant d'un autre site,
  // sauf du front. Même liste que session.trustedOrigins.
  app.enableCsrfProtection({ trustedOrigins: frontendOrigins });
  app.enableShutdownHooks();

  app.setGlobalPrefix('/api');
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  app.enableCors({
    origin: frontendOrigins,
    // autorise le navigateur à envoyer et recevoir le cookie de session
    credentials: true,
  });

  // SWAGGER
  const document = new DocumentBuilder()
    .setTitle('Ubom API')
    .setVersion('1.0')
    .addCookieAuth('__Host-sid')
    .addSecurityRequirements('cookie')
    .build();
  SwaggerModule.setup('docs', app, () =>
    SwaggerModule.createDocument(app, document),
  );
}
