import { ConflictException, Injectable } from '@nestjs/common';
import { UsersRepository } from '../../features/users/users.repository.js';
import { PasswordHasher } from '@nestjs/authentication';
import { User } from '../../features/users/users.model..js';

@Injectable()
export class CredentialsService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async register(email: string, password: string): Promise<User> {
    const user = await this.usersRepository.findByEmail(email);
    if (user) {
      throw new ConflictException('Email already registered');
    }

    const passwordHash = await this.passwordHasher.hash(password);
    return this.usersRepository.create(email, passwordHash);
  }

  async verify(email: string, password: string): Promise<User | null> {
    const found = await this.usersRepository.findCredentials(email);

    const valid = await this.passwordHasher.verify(
      password,
      found?.passwordHash,
    );
    if (!valid || !found?.passwordHash) {
      return null;
    }

    if(this.passwordHasher.needsRehash(found.passwordHash)){
      await this.usersRepository.updatePasswordHash(found.user.id, await this.passwordHasher.hash(password))
    }

    return found.user
  }

  // /**
  //  * The user or null when the email or the password is wrong
  //  * @param email
  //  * @param password
  //  */
  // async verify(email: string, password: string): Promise<User | null> {
  //   const found = await this.usersRepository.findCredentials(email);
  //   // with no account, verify() checks a dummy hash, so the response doesn't reveal with emails are registered
  //   const valid = await this.passwordHasher.verify(
  //     password,
  //     found?.passwordHash,
  //   );
  //   if (!valid || !found) {
  //     return null;
  //   }
  //   if (this.passwordHasher.needsRehash(found.passwordHash)) {
  //     await this.usersRepository.updatePasswordHash(
  //       found.user.id,
  //       await this.passwordHasher.hash(password),
  //     );
  //   }
  //   return found.user;
  // }
}
