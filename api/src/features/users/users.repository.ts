import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { users } from '../../database/schema/users.js';
import { eq } from 'drizzle-orm';
import { User } from './users.model..js';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';

const columns = {
  id: users.id,
  email: users.email,
  createdAt: users.createdAt,
};

@Injectable()
export class UsersRepository {
  // injection de l'instance Drizzle pour faire les requetes
  constructor(
    @InjectDrizzle()
    private readonly db: NodePgDatabase,
  ) {}

  /**
   * The new user or null when email is taken
   * @param email
   * @param passwordHash
   */
  async create(email: string, passwordHash: string): Promise<User | null> {
    const [user] = await this.db
      .insert(users)
      .values({
        email: this.normalize(email),
        passwordHash,
      })
      .onConflictDoNothing({ target: users.email })
      .returning(columns);

    return user || null;
  }

  async findById(id: string): Promise<User | null> {
    const [user] = await this.db
      .select(columns)
      .from(users)
      .where(eq(users.id, id));
    return user || null;
  }

  /**
   * For password signIn only
   * @param email
   * @returns
   */
  async findCredentials(
    email: string,
  ): Promise<{ user: User; passwordHash: string } | null> {
    const [row] = await this.db
      .select()
      .from(users)
      .where(eq(users.email, this.normalize(email)));

    if (!row) {
      return null;
    }
    const { passwordHash, ...user } = row;
    return { user, passwordHash };
  }

  async updatePasswordHash(id: string, passwordHash: string): Promise<void> {
    await this.db.update(users).set({ passwordHash }).where(eq(users.id, id));
  }

  normalize = (email: string) => email.trim().normalize('NFC').toLowerCase();
}
