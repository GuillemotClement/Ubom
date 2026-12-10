import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { DrizzleDB } from '../../database/database.js';
import { users } from '../../database/schema/users.js';
import { eq } from 'drizzle-orm';
import { User } from './users.model..js';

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
    private readonly db: DrizzleDB,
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
  // async create(
  //   email: string,
  //   hashedPassword: string,
  //   username: string,
  // ): Promise<UserSelect | undefined> {
  //   const [row] = await this.db
  //     .insert(user)
  //     .values({
  //       email,
  //       password: hashedPassword,
  //       username,
  //     })
  //     .returning();
  //   return row;
  // }

  // async findOneByEmail(email: string): Promise<UserSelect | undefined> {
  //   const [row] = await this.db
  //     .select()
  //     .from(user)
  //     .where(eq(user.email, email))
  //     .limit(1);
  //   return row;
  // }

  // async updatePasswordHash(
  //   userId: number,
  //   passwordHash: string,
  // ): Promise<UserSelect> {
  //   const [row] = await this.db
  //     .update(user)
  //     .set({ password: passwordHash })
  //     .where(eq(user.id, userId))
  //     .returning();
  //   return row;
  // }

  // async findOneByEmail(email: string): Promise<UserResponse | undefined> {
  //   const [user] = await this.db
  //     .select({
  //       id: usersTable.id,
  //       email: usersTable.email,
  //       username: usersTable.username,
  //       createdAt: usersTable.createdAt,
  //     })
  //     .from(usersTable)
  //     .where(eq(usersTable.email, email))
  //     .limit(1);

  //   return user;
  // }

  // async findOneByEmailWithPassword(email: string): Promise<User | undefined> {
  //   const [user] = await this.db
  //     .select()
  //     .from(usersTable)
  //     .where(eq(usersTable.email, email))
  //     .limit(1);

  //   return user;
  // }

  // async create(data: UserInsert): Promise<User> {
  //   const [createdUser] = await this.db
  //     .insert(usersTable)
  //     .values(data)
  //     .returning();
  //   return createdUser;
  // }

  // async existByUsername(username: string): Promise<boolean> {
  //   const [row] = await this.db
  //     .select({ id: usersTable.id })
  //     .from(usersTable)
  //     .where(eq(usersTable.username, username))
  //     .limit(1);
  //   return row != undefined;
  // }

  // async existByEmail(email: string): Promise<boolean> {
  //   const [row] = await this.db
  //     .select({ id: usersTable.id })
  //     .from(usersTable)
  //     .where(eq(usersTable.email, email))
  //     .limit(1);
  //   return row != undefined;
  // }

  // async findOneById(id: number): Promise<User | undefined> {
  //   const [user] = await this.db
  //     .select()
  //     .from(usersTable)
  //     .where(eq(usersTable.id, id))
  //     .limit(1);

  //   return user;
  // }
}
