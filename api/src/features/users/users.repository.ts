import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, eq } from 'drizzle-orm';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { users } from '../../database/schema/users.js';
import { normalizeEmail } from '../../core/tools/tool.js';
import { User } from './users.model.js';

// Tout sauf le hash : il ne sort du repository que par findCredentials().
const userColumns = {
  id: users.id,
  email: users.email,
  createdAt: users.createdAt,
  updatedAt: users.updatedAt,
  emailVerified: users.emailVerified,
  role: users.role,
};

@Injectable()
export class UsersRepository {
  constructor(
    @InjectDrizzle()
    private readonly db: NodePgDatabase,
  ) {}

  async findById(id: string): Promise<User | null> {
    const [user] = await this.db
      .select(userColumns)
      .from(users)
      .where(eq(users.id, id));
    return user ?? null;
  }

  /** Le nouvel utilisateur, ou null quand l'email est déjà pris. */
  async create(email: string, passwordHash: string): Promise<User | null> {
    // Insertion directe + contrainte unique : une lecture avant l'insertion
    // laisserait passer deux inscriptions simultanées avec le même email.
    const [user] = await this.db
      .insert(users)
      .values({ email: normalizeEmail(email), passwordHash })
      .onConflictDoNothing({ target: users.email })
      .returning(userColumns);
    return user ?? null;
  }

  /** Pour la connexion par mot de passe uniquement. */
  async findCredentials(
    email: string,
  ): Promise<{ user: User; passwordHash: string } | null> {
    const [row] = await this.db
      .select({ ...userColumns, passwordHash: users.passwordHash })
      .from(users)
      .where(eq(users.email, normalizeEmail(email)));
    if (!row) {
      return null;
    }
    const { passwordHash, ...user } = row;
    return { user, passwordHash };
  }

  async updatePasswordHash(id: string, passwordHash: string): Promise<void> {
    await this.db.update(users).set({ passwordHash }).where(eq(users.id, id));
  }

  /** Utilisé par la vérification d'email (pas encore branchée). */
  async markEmailVerified(id: string, email: string): Promise<boolean> {
    const updated = await this.db
      .update(users)
      .set({ emailVerified: true })
      .where(and(eq(users.id, id), eq(users.email, normalizeEmail(email))))
      .returning({ id: users.id });
    return updated.length === 1;
  }
}
