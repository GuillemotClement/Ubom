import { Injectable } from '@nestjs/common';
import {
  AuthenticationStorage,
  type SessionRecord,
  type SessionStore,
} from '@nestjs/authentication';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, eq, lt, lte } from 'drizzle-orm';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { sessions } from '../../database/schema/sessions.js';

type SessionRow = typeof sessions.$inferSelect;

// Les champs optionnels reviennent absents (undefined), jamais null : règle du SessionStore.
const toRecord = ({
  mfa,
  metadata,
  ...session
}: SessionRow): SessionRecord => ({
  ...session,
  ...(mfa && { mfa }),
  ...(metadata && { metadata }),
});

/** Les sessions navigateur en base, enregistrées auprès de @nestjs/authentication. */
@Injectable()
export class DrizzleSessionStore implements SessionStore {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    storage: AuthenticationStorage,
  ) {
    storage.registerSource({ sessions: this });
  }

  async getSession(id: string): Promise<SessionRecord | undefined> {
    const [row] = await this.db
      .select()
      .from(sessions)
      .where(eq(sessions.id, id));
    return row && toRecord(row);
  }

  async createSession(record: SessionRecord): Promise<void> {
    const { id, userId, createdAt, expiresAt, lastActiveAt, mfa, metadata } =
      record;
    await this.db.insert(sessions).values({
      id,
      userId,
      createdAt,
      expiresAt,
      lastActiveAt,
      mfa,
      metadata,
    });
    // Garde la table bornée : les sessions passées leur expiration absolue partent.
    await this.db.delete(sessions).where(lte(sessions.expiresAt, createdAt));
  }

  async touchSession(id: string, lastActiveAt: Date): Promise<void> {
    // Une seule écriture conditionnelle : ne recrée jamais une session supprimée
    // et ne fait jamais reculer lastActiveAt.
    await this.db
      .update(sessions)
      .set({ lastActiveAt })
      .where(and(eq(sessions.id, id), lt(sessions.lastActiveAt, lastActiveAt)));
  }

  async deleteSession(id: string): Promise<boolean> {
    const deleted = await this.db
      .delete(sessions)
      .where(eq(sessions.id, id))
      .returning({ id: sessions.id });
    return deleted.length === 1;
  }

  async listUserSessions(userId: string): Promise<SessionRecord[]> {
    const rows = await this.db
      .select()
      .from(sessions)
      .where(eq(sessions.userId, userId));
    return rows.map(toRecord);
  }

  async deleteUserSessions(userId: string): Promise<void> {
    await this.db.delete(sessions).where(eq(sessions.userId, userId));
  }
}
