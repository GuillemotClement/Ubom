import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { DrizzleDB } from '../../database/database.js';
import {
  UserSessionSelect,
  userSessionTable,
} from '../../database/schema/users.js';
import { eq } from 'drizzle-orm';

@Injectable()
export class TokenRepository {
  constructor(@InjectDrizzle() private readonly db: DrizzleDB) {}

  async create(
    userId: number,
    hashedToken: string,
    expiredAt: Date,
  ): Promise<UserSessionSelect> {
    const [createToken] = await this.db
      .insert(userSessionTable)
      .values({
        userId,
        hashedToken,
        expiredAt,
      })
      .returning();
    return createToken;
  }

  async deleteById(tokenId: number) {
    await this.db
      .delete(userSessionTable)
      .where(eq(userSessionTable.id, tokenId));
  }

  async deleteByUserId(userId: number) {
    await this.db
      .delete(userSessionTable)
      .where(eq(userSessionTable.userId, userId));
  }

  async deleteByHashedToken(hashedToken: string) {
    await this.db
      .delete(userSessionTable)
      .where(eq(userSessionTable.hashedToken, hashedToken));
  }

  async findById(refreshTokenId: number) {
    const [row] = await this.db
      .select()
      .from(userSessionTable)
      .where(eq(userSessionTable.id, refreshTokenId))
      .limit(1);
    return row;
  }

  async findByUserId(userId: number) {
    const [row] = await this.db
      .select()
      .from(userSessionTable)
      .where(eq(userSessionTable.userId, userId))
      .limit(1);

    return row;
  }

  async findByHashedToken(token: string) {
    const [row] = await this.db
      .select()
      .from(userSessionTable)
      .where(eq(userSessionTable.hashedToken, token))
      .limit(1);
    return row;
  }

  async rotateRefreshToken(
    oldHashedToken: string,
    userId: number,
    newHashedToken: string,
    expiredAt: Date,
  ): Promise<UserSessionSelect | null> {
    return this.db.transaction(async (tx) => {
      // supprime l'ancien token
      const deleted = await tx
        .delete(userSessionTable)
        .where(eq(userSessionTable.hashedToken, oldHashedToken))
        .returning();

      // aucune ligne supprimée -> on annule
      if (deleted.length === 0) {
        return null;
      }

      // creation du nouveau token
      const [created] = await tx
        .insert(userSessionTable)
        .values({ userId, hashedToken: newHashedToken, expiredAt })
        .returning();

      return created;
    });
  }

  async createRefreshToken(
    userId: number,
    hashedToken: string,
    expiredAt: Date,
  ): Promise<UserSessionSelect> {
    return this.db.transaction(async (tx) => {
      // supprime ancien token si present
      await tx
        .delete(userSessionTable)
        .where(eq(userSessionTable.userId, userId));

      const [created] = await tx
        .insert(userSessionTable)
        .values({ userId, hashedToken, expiredAt })
        .returning();

      return created;
    });
  }
}
