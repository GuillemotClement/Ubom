import { Inject, Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { DrizzleDB } from '../../database/database.js';
import {
  hub,
  hubRole,
  hubStatus,
  hubUser,
} from '../../database/schema/hubs.js';
import { eq } from 'drizzle-orm';
import {
  HubInsert,
  HubRoleSelect,
  HubSelect,
  HubStatusSelect,
} from './hubs.model.js';
import { HubRole, HubStatus } from './hubs.enum.js';

@Injectable()
export class HubsRepository {
  constructor(
    @InjectDrizzle()
    private readonly db: DrizzleDB,
  ) {}

  async create(
    data: HubInsert,
    roleId: number,
    statusId: number,
    userId: number,
  ): Promise<HubSelect> {
    return this.db.transaction(async (tx) => {
      // creation du hub
      const [created] = await tx.insert(hub).values(data).returning();

      if (!created) {
        throw new Error('failed to inserted new Hub');
      }

      await tx.insert(hubUser).values({
        hubId: created.id,
        hubRoleId: roleId,
        hubStatusId: statusId,
        userId,
        isOwner: true,
      });

      return created;
    });
  }

  async findHubsByUserId(userId: number) {
    return this.db
      .select({
        hubId: hub.id,
        hubName: hub.name,
      })
      .from(hubUser)
      .leftJoin(hub, eq(hubUser.hubId, hub.id))
      .where(eq(hubUser.userId, userId))
      .orderBy(hub.createdAt);
  }
  // ROLE HUB
  async findRoleByName(role: HubRole): Promise<HubRoleSelect | undefined> {
    const [row] = await this.db
      .select()
      .from(hubRole)
      .where(eq(hubRole.name, role))
      .limit(1);

    return row;
  }

  // STATUS HUB
  async findStatusByName(
    status: HubStatus,
  ): Promise<HubStatusSelect | undefined> {
    const [row] = await this.db
      .select()
      .from(hubStatus)
      .where(eq(hubStatus.name, status))
      .limit(1);
    return row;
  }
}
