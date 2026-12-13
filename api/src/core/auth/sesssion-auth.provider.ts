import {
  AuthenticationRegistry,
  SessionCookieProvider,
  SessionRecord,
} from '@nestjs/authentication';
import { Injectable } from '@nestjs/common';
import { UsersRepository } from '../../features/users/users.repository.js';
import { User } from '../../features/users/users.model..js';

@Injectable()
export class SessionAuth extends SessionCookieProvider<User> {
  constructor(
    private readonly usersRepository: UsersRepository,
    registry: AuthenticationRegistry,
  ) {
    super();
    // add this provider to the chain the guards runs for every request
    registry.registerProvider(this);
  }

  validate(session: SessionRecord) {
    return this.usersRepository.findById(session.userId);
  }
}
