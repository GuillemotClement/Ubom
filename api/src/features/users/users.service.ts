import { Injectable } from '@nestjs/common';
import { User, UserInsert } from './users.model..js';
import { UsersRepository } from './users.repository.js';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  private normalizeEmail(email: string): string {
    return email.trim().toLowerCase();
  }

  // findOnyByEmail(email: string): Promise<User | undefined> {
  //   return this.usersRepository.findByEmail(this.normalizeEmail(email));
  // }

  findOneByEmailWithPassword(email: string): Promise<User | undefined> {
    return this.usersRepository.findOneByEmailWithPassword(
      this.normalizeEmail(email),
    );
  }

  async isUsernameTaken(username: string): Promise<boolean> {
    return this.usersRepository.existByUsername(username.trim());
  }

  async isEmailTaken(email: string): Promise<boolean> {
    return this.usersRepository.existByEmail(email.trim());
  }

  create(data: UserInsert): Promise<User> {
    return this.usersRepository.create(data);
  }

  findOneById(id: number): Promise<User | undefined> {
    return this.usersRepository.findOneById(id);
  }
}
