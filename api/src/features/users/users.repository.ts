import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { DrizzleDB } from '../../database/database.js';
import { usersTable } from '../../database/schema/users.js';
import { eq } from 'drizzle-orm';
import { UserInsert, User, UserResponse } from './users.model..js';

@Injectable()
export class UsersRepository {
  // injection de l'instance Drizzle pour faire les requetes
  constructor(
    @InjectDrizzle()
    private readonly db: DrizzleDB,
  ) {}

  async findOneByEmail(email: string): Promise<UserResponse | undefined> {
    const [user] = await this.db
      .select({
        id: usersTable.id,
        email: usersTable.email,
        username: usersTable.username,
        createdAt: usersTable.createdAt,
      })
      .from(usersTable)
      .where(eq(usersTable.email, email))
      .limit(1);

    return user;
  }

  async findOneByEmailWithPassword(email: string): Promise<User | undefined> {
    const [user] = await this.db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email))
      .limit(1);

    return user;
  }

  async create(data: UserInsert): Promise<User> {
    const [createdUser] = await this.db
      .insert(usersTable)
      .values(data)
      .returning();
    return createdUser;
  }

  async existByUsername(username: string): Promise<boolean> {
    const [row] = await this.db
      .select({ id: usersTable.id })
      .from(usersTable)
      .where(eq(usersTable.username, username))
      .limit(1);
    return row != undefined;
  }

  async existByEmail(email: string): Promise<boolean> {
    const [row] = await this.db
      .select({ id: usersTable.id })
      .from(usersTable)
      .where(eq(usersTable.email, email))
      .limit(1);
    return row != undefined;
  }

  async findOneById(id: number): Promise<User | undefined> {
    const [user] = await this.db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, id))
      .limit(1);

    return user;
  }
}
