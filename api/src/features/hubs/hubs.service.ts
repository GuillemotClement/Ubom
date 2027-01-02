import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { Hub, HubDetail } from './hubs.model.js';
import { HubsRepository } from './hubs.repository.js';
import { CreateHubDto, listHubsQuery, UpdateHubDto } from './hubs.schema.js';
import { randomInt } from 'crypto';

@Injectable()
export class HubsService {
  constructor(private readonly hubsRepository: HubsRepository) {}

  async findAllByUserId(userId: string, query: listHubsQuery): Promise<Hub[]> {
    return this.hubsRepository.findAllByUserId(userId, query);
  }

  async findOneById(userId: string, hubId: string): Promise<HubDetail> {
    const hub = await this.hubsRepository.findOneById(userId, hubId);

    if (!hub) {
      throw new NotFoundException('not found');
    }

    const members = await this.hubsRepository.getMemberForHub(hubId);

    return {
      ...hub,
      members,
    };
  }

  private generateInvitationKey(): string {
    const INVITATION_KEY_LENGTH = 10;
    const INVITATION_KEY_ALPHABET =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

    return Array.from(
      { length: INVITATION_KEY_LENGTH },
      () => INVITATION_KEY_ALPHABET[randomInt(INVITATION_KEY_ALPHABET.length)],
    ).join('');
  }

  /**
   * Vérifie si la clé d'invitation est déjà utiliser
   * @param key
   * @returns
   */
  private async checkValideInvalideKey(key: string): Promise<boolean> {
    return await this.hubsRepository.checkGenerateInvitationKey(key);
  }

  async create(userId: string, dto: CreateHubDto): Promise<Hub> {
    //     const [role, status] = await Promise.all([
    //       this.hubsRepository.findRoleByName(.ADMIN),
    //       this.hubsRepository.findStatusByName(HUB_STATUS.VALIDER),
    //     ]);
    //
    //     if (!role || !status) {
    //       throw new InternalServerErrorException();
    //     }

    let isValidKey = false;
    let invitationKey = '';
    do {
      invitationKey = this.generateInvitationKey();
      isValidKey = await this.checkValideInvalideKey(invitationKey);
    } while (isValidKey);

    const values = {
      ...dto,
      invitationKey,
    };

    return await this.hubsRepository.create(values, role.id, status.id, userId);
  }

  //   async update(userId: string, hubId: string, dto: UpdateHubDto): Promise<Hub> {
  //     const hub = await this.hubsRepository.findOneById(userId, hubId);
  //     if (!hub) {
  //       throw new NotFoundException();
  //     }
  //
  //     const status = await this.hubsRepository.findUserStatusForHub(
  //       userId,
  //       hubId,
  //     );
  //
  //     const role = await this.hubsRepository.findUserRoleForHub(userId, hubId);
  //     if (role !== HUB_ROLE.ADMIN && status !== HUB_STATUS.VALIDER) {
  //       throw new UnauthorizedException(
  //         "Vous n'avez pas les droits pour modifier le foyer",
  //       );
  //     }
  //
  //     return this.hubsRepository.update(userId, hubId, dto);
  //   }

  //   async remove(userId: string, hubId: string): Promise<void> {
  //     // on vérifie si user est bien membre du foyer
  //     const hub = await this.hubsRepository.findOneById(userId, hubId);
  //     if (!hub) {
  //       throw new NotFoundException();
  //     }
  //
  //     // user doit être propriétaire et avoir designer un successeur si plusieurs membres font partis du foyer
  //     let canDelete = false;
  //     // on compte le nombre de membre
  //     const countMembers = await this.hubsRepository.getNumberOfMember(hubId);
  //     // on verifie si il est propriétaire
  //     const isOwner = await this.hubsRepository.userIsOwner(userId, hubId);
  //
  //     if (countMembers == 1 && !isOwner) {
  //       throw new UnauthorizedException(
  //         'un successeur doit être désigner avant de pouvoir supprimer le foyer',
  //       );
  //     }
  //
  //     return this.hubsRepository.remove(userId, hubId);
  //   }

  //   async findByInvitationKey(key: string) {
  //     const hub = await this.hubsRepository.findByInvitationKey(key);
  //
  //     if (!hub) {
  //       throw new NotFoundException('Foyer introuvable');
  //     }
  //
  //     const numberOfMembers = await this.hubsRepository.getNumberOfMember(hub.id);
  //
  //     const owner = await this.hubsRepository.findHubOwner(hub.id);
  //
  //     const response = {
  //       id: hub.id,
  //       name: hub.name,
  //       owner: owner.owner,
  //       members: numberOfMembers,
  //     };
  //
  //     return response;
  //   }
  //

  // NEW =========================================================
  //   async setPrincipalHub(userId: string, hubId: string): Promise<void> {
  //     // REGLES METIERS
  //     // un seul foyer principal par user
  //     // si user a deja un principal, on doit venir set l'ancien a false et le nouveau a true
  //
  //     const isValideMember = await this.hubsRepository.isValidateMember(
  //       userId,
  //       hubId,
  //     );
  //
  //     if (!isValideMember) {
  //       throw new NotFoundException('Foyer introuvable');
  //     }
  //
  //     await this.hubsRepository.setPrincipalHub(userId, hubId);
  //   }
  //
  //
  //
  // REQUEST TO JOIN ===========================================================
  async requestToJoin(userId: string, hubId: string): Promise<void> {
    const hub = await this.hubsRepository.findById(hubId);
    const conflictExceptionMessage = 'Vous avez déjà une demande pour ce foyer';
    if (!hub) {
      throw new NotFoundException('Foyer introuvable');
    }

    // une ligne existe déjà: en attente, validé ou refuser
    const status = await this.hubsRepository.findUserStatusForHub(
      userId,
      hubId,
    );
    if (status) {
      throw new ConflictException(conflictExceptionMessage);
    }

    const created = await this.hubsRepository.requestToJoin(userId, hubId);
    if (!created) {
      throw new ConflictException(conflictExceptionMessage);
    }
  }
}
