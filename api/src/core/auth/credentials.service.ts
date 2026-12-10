import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersRepository } from '../../features/users/users.repository.js';
import { PasswordHasher } from '@nestjs/authentication';
import { SafeUser, User } from '../../features/users/users.model..js';

@Injectable()
export class CredentialsService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async register(email: string, password: string): Promise<User> {
    const user = await this.usersRepository.create(
      email,
      await this.passwordHasher.hash(password),
    );
    if (!user) {
      throw new ConflictException('Email is already registered');
    }
    return user;
  }

  /**
   * The user or null when the email or the password is wrong
   * @param email
   * @param password
   */
  async verify(email: string, password: string): Promise<User | null> {
    const found = await this.usersRepository.findCredentials(email);
    // with no account, verify() checks a dummy hash, so the response doesn't reveal with emails are registered
    const valid = await this.passwordHasher.verify(
      password,
      found?.passwordHash,
    );
    if (!valid || !found) {
      return null;
    }
    if (this.passwordHasher.needsRehash(found.passwordHash)) {
      await this.usersRepository.updatePasswordHash(
        found.user.id,
        await this.passwordHasher.hash(password),
      );
    }
    return found.user;
  }

  // async register(
  //   email: string,
  //   password: string,
  //   username: string,
  // ): Promise<SafeUser> {
  //   if (await this.usersRepository.findOneByEmail(email)) {
  //     throw new ConflictException('Email is already registered');
  //   }

  //   const hashedPassword = await this.passwordHasher.hash(password);
  //   const createdUser = await this.usersRepository.create(
  //     email,
  //     hashedPassword,
  //     username,
  //   );

  //   if (!createdUser) {
  //     throw new InternalServerErrorException('no access to db');
  //   }

  //   return {
  //     id: createdUser.id,
  //     email: createdUser.email,
  //     username: createdUser.username,
  //     registeredAt: createdUser.registeredAt,
  //   };
  // }

  // async verify(email: string, password: string): Promise<SafeUser | null> {
  //   const found = await this.usersRepository.findOneByEmail(email);

  //   const valid = await this.passwordHasher.verify(password, found?.password);
  //   if (!valid || !found) {
  //     throw new UnauthorizedException('invalid credentials');
  //   }

  //   if (this.passwordHasher.needsRehash(found.password)) {
  //     const newHashedPassword = await this.passwordHasher.hash(found.password);
  //     await this.usersRepository.updatePasswordHash(
  //       found.id,
  //       newHashedPassword,
  //     );
  //   }

  //   return {
  //     id: found.id,
  //     email: found.email,
  //     username: found.username,
  //     registeredAt: found.registeredAt,
  //   };
  // }
}
