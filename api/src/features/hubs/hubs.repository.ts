import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { hub, hubUser } from '../../database/schema/hubs.js';
import { and, count, eq } from 'drizzle-orm';
import { Hub, HubDetailByUser } from './hubs.model.js';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { listHubsQuery, UpdateHubDto } from './hubs.schema.js';
import { users } from '../../database/schema/users.js';

const hubColumns = {
  id: hub.id,
  name: hub.name,
  street: hub.street,
  city: hub.city,
  country: hub.country,
  createdAt: hub.createdAt,
  updatedAt: hub.updatedAt,
  invitationKey: hub.invitationKey,
  status: hubUser.status,
  isPrincipal: hubUser.isPrincipal,
  role: hubUser.role,
  isOwner: hubUser.isOwner,
};

const hubDetailCols = {
  ...hubColumns,
  userConnectedRole: hubUser.role,
  userConnectedStatus: hubUser.status,
  userConnectedIsOwner: hubUser.isOwner,
  userConnectedIsPrincipal: hubUser.isPrincipal,
  invitationKey: hub.invitationKey,
};

const hubMembersCols = {
  userId: users.id,
  email: users.email,
  submitedAt: hubUser.submitedAt,
  joinedAt: hubUser.joinedAt,
  updatedAt: hubUser.updatedAt,
  role: hubUser.role,
  status: hubUser.status,
};

@Injectable()
export class HubsRepository {
  constructor(
    @InjectDrizzle()
    private readonly db: NodePgDatabase,
  ) {}

  // FIND ======================================================================================
  findAllByUserId(
    userId: string,
    { limit, offset }: listHubsQuery,
  ): Promise<Hub[]> {
    // sans resultat drizzle retourne un []
    // pas besoin de gerer ce cas, on retourne directment le resultat
    // TODO: add count nomber of membres in the foyer
    return (
      this.db
        .select(hubColumns)
        .from(hubUser)
        // on retourne que les lignes qui sont lier user -> hub
        .innerJoin(hub, eq(hubUser.hubId, hub.id))
        // .innerJoin(hubStatus, eq(hubUser.hubStatusId, hubStatus.id))
        // .innerJoin(hubRole, eq(hubRole.id, hubUser.hubRoleId))
        .where(
          and(
            eq(hubUser.userId, userId),
            // on recupere que si l'user est valider dans un autre foyer
            // eq(hubStatus.name, HUB_STATUS.VALIDER),
            eq(hubUser.status, 'validate'),
          ),
        )
        // eq(hubUser.userId, userId))
        // on trie sur la date de creation puis sur l'id
        .orderBy(hub.createdAt, hub.id)
        .limit(limit)
        .offset(offset)
    );
  }

  /**
   * L'utilisateur doit être associer à l'user et valider
   * @param userId
   * @param hubId
   * @returns
   */
  async findOneById(
    userId: string,
    hubId: string,
  ): Promise<HubDetailByUser | undefined> {
    const [result] = await this.db
      .select(hubDetailCols)
      .from(hubUser)
      .innerJoin(hub, eq(hubUser.hubId, hub.id))
      .where(
        and(
          eq(hubUser.userId, userId),
          eq(hubUser.status, 'validate'),
          eq(hub.id, hubId),
        ),
      )
      .limit(1);
    return result;
  }

  async findById(hubId: string): Promise<Hub | undefined> {
    const [result] = await this.db
      .select()
      .from(hub)
      .where(eq(hub.id, hubId))
      .limit(1);
    return result;
  }

  async findByInvitationKey(key: string): Promise<Hub> {
    const [row] = await this.db
      .select()
      .from(hub)
      .where(eq(hub.invitationKey, key))
      .limit(1);
    return row;
  }

  async findHubOwner(hubId: string): Promise<{ owner: string }> {
    const [row] = await this.db
      .select({ owner: users.email })
      .from(hubUser)
      .innerJoin(users, eq(hubUser.userId, users.id))
      .where(and(eq(hubUser.isOwner, true), eq(hubUser.hubId, hubId)))
      .limit(1);
    return row;
  }

  // async getMemberForHub(hubId: string): Promise<HubMember[]> {
  //   return this.db
  //     .select(hubMembersCols)
  //     .from(hubUser)
  //     .innerJoin(users, eq(hubUser.userId, users.id))
  //     .where(eq(hubUser.hubId, hubId));
  // }

  /**
   * A la creation, l'user est automatiquement admin et proprietaire du foyer
   * Il obtient également le statut valider.
   * @param data
   * @param roleId
   * @param statusId
   * @param userId
   * @returns
   */
  //   async create(
  //     data: HubInsert,
  //     roleId: string,
  //     statusId: string,
  //     userId: string,
  //   ): Promise<Hub> {
  //     return this.db.transaction(async (tx) => {
  //       // creation du hub
  //       const [created] = await tx.insert(hub).values(data).returning();
  //
  //       if (!created) {
  //         throw new Error('failed to inserted new Hub');
  //       }
  //
  //       // check si l'utilisateur à déjà un foyer principal
  //       const [principalHub] = await tx
  //         .select({ id: hubUser.id })
  //         .from(hubUser)
  //         .where(and(eq(hubUser.userId, userId), eq(hubUser.isPrincipal, true)))
  //         .limit(1);
  //
  //       // ajout de la relation hub -> user
  //       await tx.insert(hubUser).values({
  //         hubId: created.id,
  //         hubRoleId: roleId,
  //         hubStatusId: statusId,
  //         isAccepted: true,
  //         userId,
  //         isOwner: true,
  //         isPrincipal: !principalHub,
  //         joinedAt: new Date(),
  //       });
  //
  //       return created;
  //     });
  //   }

  async update(userId: string, hubId: string, dto: UpdateHubDto): Promise<Hub> {
    const [update] = await this.db
      .update(hub)
      .set({ ...dto })
      .where(and(eq(hub.id, hubId), eq(hubUser.userId, userId)))
      .returning(hubColumns);
    return update;
  }

  async remove(userId: string, hubId: string): Promise<void> {
    const deleted = await this.db
      .delete(hub)
      .where(and(eq(hub.id, hubId), eq(hubUser.userId, userId)))
      .returning();
    if (deleted.length === 0) {
      throw new NotFoundException();
    }
  }

  async getNumberOfMember(hubId: string): Promise<number> {
    const [row] = await this.db
      .select({
        count: count(),
      })
      .from(hubUser)
      // .innerJoin(hubStatus, eq(hubStatus.id, hubUser.hubStatusId))
      .where(and(eq(hubUser.hubId, hubId), eq(hubUser.status, 'validate')));

    return row?.count ?? 0;
  }

  async userIsOwner(userId: string, hubId: string): Promise<boolean> {
    const [row] = await this.db
      .select({ id: hubUser.id })
      .from(hubUser)
      .where(
        and(
          eq(hubUser.userId, userId),
          eq(hubUser.hubId, hubId),
          eq(hubUser.isOwner, true),
        ),
      )
      .limit(1);

    return row !== undefined;
  }

  // ROLE HUB ===================================================================
  //   async findRoleByName(role: HUB_ROLE): Promise<HubRoleSelect | undefined> {
  //     const [row] = await this.db
  //       .select()
  //       .from(hubRole)
  //       .where(eq(hubRole.name, role))
  //       .limit(1);
  //
  //     return row;
  //   }

  //   async findUserRoleForHub(
  //     userId: string,
  //     hubId: string,
  //   ): Promise<HUB_ROLE | undefined> {
  //     const [row] = await this.db
  //       .select({ role: hubRole.name })
  //       .from(hubUser)
  //       .innerJoin(hubRole, eq(hubUser.hubRoleId, hubRole.id))
  //       .where(and(eq(hubUser.hubId, hubId), eq(hubUser.userId, userId)))
  //       .limit(1);
  //
  //     return row?.role;
  //   }

  // STATUS HUB ===============================================================
  // async findStatusByName(
  //   status: HUB_STATUS,
  // ): Promise<HubStatusSelect | undefined> {
  //   const [row] = await this.db
  //     .select()
  //     .from(hubStatus)
  //     .where(eq(hubStatus.name, status))
  //     .limit(1);
  //   return row;
  // }

  //   async findUserStatusForHub(
  //     userId: string,
  //     hubId: string,
  //   ): Promise<HUB_STATUS | undefined> {
  //     const [row] = await this.db
  //       .select({ status: hubStatus.name })
  //       .from(hubUser)
  //       .innerJoin(hubStatus, eq(hubStatus.id, hubUser.hubStatusId))
  //       .where(and(eq(hubUser.hubId, hubId), eq(hubUser.userId, userId)))
  //       .limit(1);
  //
  //     return row?.status;
  //   }

  // INVITATION KEY
  async checkGenerateInvitationKey(key: string): Promise<boolean> {
    const [row] = await this.db
      .select({ id: hub.id })
      .from(hub)
      .where(eq(hub.invitationKey, key))
      .limit(1);

    return row !== undefined;
  }
  //
  //   async requestToJoin(
  //     hubId: string,
  //     userId: string,
  //     roleId: string,
  //     statusId: string,
  //   ) {
  //     const [result] = await this.db
  //       .insert(hubUser)
  //       .values({
  //         hubId,
  //         hubRoleId: roleId,
  //         hubStatusId: statusId,
  //         userId,
  //         isOwner: false,
  //       })
  //       .returning();
  //
  //     return result;
  //   }

  // NEW ============================================================================
  //   async isValidateMember(userId: string, hubId: string): Promise<boolean> {
  //     const [row] = await this.db
  //       .select({
  //         id: hubUser.id,
  //       })
  //       .from(hubUser)
  //       .innerJoin(hubStatus, eq(hubUser.hubStatusId, hubStatus.id))
  //       .where(
  //         and(
  //           eq(hubUser.userId, userId),
  //           eq(hubUser.hubId, hubId),
  //           eq(hubStatus.name, HUB_STATUS.VALIDER),
  //         ),
  //       )
  //       .limit(1);
  //
  //     return row !== undefined;
  //   }

  async setPrincipalHub(userId: string, hubId: string): Promise<void> {
    return this.db.transaction(async (tx) => {
      // 1. on retire l'ancien foyer principal
      await tx
        .update(hubUser)
        .set({ isPrincipal: false })
        .where(and(eq(hubUser.userId, userId), eq(hubUser.isPrincipal, true)));
      // }

      // 2. on set le nouveau foyer principal -> erreur si aucune ligne trouver donc rollback
      const [updated] = await tx
        .update(hubUser)
        .set({ isPrincipal: true })
        .where(and(eq(hubUser.userId, userId), eq(hubUser.hubId, hubId)))
        .returning({ id: hubUser.id });

      // permet d'annuler la transaction si le la ligne n'est pas trouver
      if (!updated) {
        throw new Error('failed to set principal hub');
      }
    });
  }
}
