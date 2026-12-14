import { Module } from '@nestjs/common';
import { UsersModule } from '../../features/users/users.module.js';
import { AuthController } from './auth.controller.js';
import { CredentialsService } from './credentials.service.js';
import { DrizzleSessionStore } from './drizzle-session.store.js';
import { SessionAuth } from './session-auth.provider.js';
import { SessionsController } from './sessions.controller.js';

// TODO: vérification d'email et mot de passe oublié. Les fichiers
// email-verification.controller.ts, email-verification.mailer.ts et
// password-reset.mailer.ts sont prêts mais pas branchés : ils ont besoin de
// MailModule (@nestjs/mail), de l'option `emailVerification` d'AuthenticationModule
// et d'un store `emailTokens` en base.
@Module({
  imports: [UsersModule],
  controllers: [AuthController, SessionsController],
  providers: [CredentialsService, SessionAuth, DrizzleSessionStore],
})
export class AuthModule {}
