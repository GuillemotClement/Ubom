import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { users } from '../../database/schema/users.js';
import { eq } from 'drizzle-orm';
import { User } from './users.model..js';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { ApiTooManyRequestsResponse } from '@nestjs/swagger';
import { normalize } from 'path';
import { normalizeEmail } from '../../core/tools/tool.js';

const columns = {
  id: users.id,
  email: users.email,
  createdAt: users.createdAt,
};

interface UserRow extends User {
  passwordHash: string | null;
}

// const normalize = (email: string) =>
//   email.trim().normalize('NFC').toLocaleLowerCase();
// const toUser = ({ id, email, emailVerified, roles }: UserRow): User => ({
//   id,
//   email,
//   emailVerified,
//   roles: [...roles],
// });

@Injectable()
export class UsersRepository {
  // injection de l'instance Drizzle pour faire les requetes
  constructor(
    @InjectDrizzle()
    private readonly db: NodePgDatabase,
  ) {}

  private normalizeEmail(email: string) {
    return email.trim().normalize('NFC').toLocaleLowerCase();
  }

  async findByEmail(email: string): Promise<User> {
    const normalizeEmail = this.normalizeEmail(email);
    const [row] = await this.db
      .select()
      .from(users)
      .where(eq(users.email, normalizeEmail));
    return row;
  }

  async findById(userId: string): Promise<User> {
    const [row] = await this.db
      .select()
      .from(users)
      .where(eq(users.id, userId));
    return row;
  }

  async create(email: string, passwordHash: string): Promise<User> {
    const [row] = await this.db
      .insert(users)
      .values({ email, passwordHash })
      .returning();
    return row;
  }

  // /**
  //  * The new user or null when email is taken
  //  * @param email
  //  * @param passwordHash
  //  */
  // async create(email: string, passwordHash: string): Promise<User | null> {
  //   const [user] = await this.db
  //     .insert(users)
  //     .values({
  //       email: this.normalize(email),
  //       passwordHash,
  //     })
  //     .onConflictDoNothing({ target: users.email })
  //     .returning(columns);

  //   return user || null;
  // }

  // async findById(id: string): Promise<User | null> {
  //   const [user] = await this.db
  //     .select(columns)
  //     .from(users)
  //     .where(eq(users.id, id));
  //   return user || null;
  // }

  // /**
  //  * For password signIn only
  //  * @param email
  //  * @returns
  //  */
  async findCredentials(
    email: string,
  ): Promise<{ user: User; passwordHash: string } | null> {
    const [row] = await this.db
      .select()
      .from(users)
      .where(eq(users.email, this.normalizeEmail(email)));

    if (!row) {
      return null;
    }
    const { passwordHash, ...user } = row;
    return { user, passwordHash };
  }

  async updatePasswordHash(id: string, passwordHash: string): Promise<void> {
    await this.db.update(users).set({ passwordHash }).where(eq(users.id, id));
  }

  // normalize = (email: string) => email.trim().normalize('NFC').toLowerCase();
}
