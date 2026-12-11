import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { hub, hubStatus, hubUser } from '../../database/schema/hubs.js';
import { and, eq } from 'drizzle-orm';
import { Hub } from './hubs.model.js';
import { HUB_STATUS } from './hubs.enum.js';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { listHubsQuery } from './hubs.schema.js';

@Injectable()
export class HubsRepository {
  constructor(
    @InjectDrizzle()
    private readonly db: NodePgDatabase,
  ) {}

  findAllByUserId(
    userId: string,
    { limit, offset }: listHubsQuery,
  ): Promise<Hub[]> {
    // sans resultat drizzle retourne un []
    // pas besoin de gerer ce cas, on retourne directment le resultat
    // TODO: add count nomber of membres in the foyer
    // TODO: add status for distinct validate, waiting or refused
    return (
      this.db
        .select({
          id: hub.id,
          name: hub.name,
          street: hub.street,
          city: hub.city,
          country: hub.country,
          createdAt: hub.createdAt,
          updatedAt: hub.updatedAt,
        })
        .from(hubUser)
        // on retourne que les lignes qui sont lier user -> hub
        .innerJoin(hub, eq(hubUser.hubId, hub.id))
        .innerJoin(hubStatus, eq(hubUser.hubStatusId, hubStatus.id))
        .where(
          and(
            eq(hubUser.userId, userId),
            // on recupere que si l'user est valider dans un autre foyer
            eq(hubStatus.name, HUB_STATUS.VALIDER),
          ),
        )
        // eq(hubUser.userId, userId))
        // on trie sur la date de creation puis sur l'id
        .orderBy(hub.createdAt, hub.id)
        .limit(limit)
        .offset(offset)
    );
  }

  // async create(
  //   data: HubInsert,
  //   roleId: number,
  //   statusId: number,
  //   userId: string,
  // ): Promise<HubSelect> {
  //   return this.db.transaction(async (tx) => {
  //     // creation du hub
  //     const [created] = await tx.insert(hub).values(data).returning();

  //     if (!created) {
  //       throw new Error('failed to inserted new Hub');
  //     }

  //     await tx.insert(hubUser).values({
  //       hubId: created.id,
  //       hubRoleId: roleId,
  //       hubStatusId: statusId,
  //       userId,
  //       isOwner: true,
  //     });

  //     return created;
  //   });
  // }

  // async findHubsByUserId(userId: string) {
  //   return this.db
  //     .select({
  //       hubId: hub.id,
  //       hubName: hub.name,
  //     })
  //     .from(hubUser)
  //     .leftJoin(hub, eq(hubUser.hubId, hub.id))
  //     .where(eq(hubUser.userId, userId))
  //     .orderBy(hub.createdAt);
  // }
  // // ROLE HUB
  // async findRoleByName(role: HubRole): Promise<HubRoleSelect | undefined> {
  //   const [row] = await this.db
  //     .select()
  //     .from(hubRole)
  //     .where(eq(hubRole.name, role))
  //     .limit(1);

  //   return row;
  // }

  // // STATUS HUB
  // async findStatusByName(
  //   status: HubStatus,
  // ): Promise<HubStatusSelect | undefined> {
  //   const [row] = await this.db
  //     .select()
  //     .from(hubStatus)
  //     .where(eq(hubStatus.name, status))
  //     .limit(1);
  //   return row;
  // }
}
