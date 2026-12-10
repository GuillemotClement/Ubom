import {
  AuthenticationRegistry,
  JwtBearerProvider,
  JwtClaims,
} from '@nestjs/authentication';
import { Injectable } from '@nestjs/common';
import { UsersRepository } from '../../features/users/users.repository.js';
import { User } from '../../features/users/users.model..js';

@Injectable()
export class JwtAuth extends JwtBearerProvider<User> {
  constructor(
    private readonly usersRepository: UsersRepository,
    registry: AuthenticationRegistry,
  ) {
    // the key, issuer and audience come from the accessToken options
    super({ realm: 'api' }); //TODO: savoir expliquer cette ligne
    registry.registerProvider(this);
  }

  // called once the signature, 'exp', 'iss', and 'aud' checked out
  // Returning null (the user was deleted) rejects the token
  validate({ sub }: JwtClaims) {
    return sub ? this.usersRepository.findById(sub) : null;
  }
}
