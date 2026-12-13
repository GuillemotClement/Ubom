import {
  AuthenticationRegistry,
  SessionCookieProvider,
  type SessionRecord,
} from '@nestjs/authentication';
import { Injectable } from '@nestjs/common';
import { UsersRepository } from '../../features/users/users.repository.js';
import type { User } from '../../features/users/users.model.js';

/**
 * Authentifie les requêtes par le cookie de session httpOnly (__Host-sid).
 * L'utilisateur est rechargé en base à chaque requête : un compte supprimé ou
 * un rôle modifié prend effet immédiatement.
 */
@Injectable()
export class SessionAuth extends SessionCookieProvider<User> {
  constructor(
    private readonly usersRepository: UsersRepository,
    registry: AuthenticationRegistry,
  ) {
    super();
    // ajoute ce provider à la chaîne que le guard global interroge à chaque requête
    registry.registerProvider(this);
  }

  // null (utilisateur supprimé) termine la session
  validate(session: SessionRecord) {
    return this.usersRepository.findById(session.userId);
  }
}
