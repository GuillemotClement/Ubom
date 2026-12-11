import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { Hub, HubInsert } from './hubs.model.js';
import { HubsRepository } from './hubs.repository.js';
import { HubRole, HubStatus } from './hubs.enum.js';
import { listHubsQuery } from './hubs.schema.js';

@Injectable()
export class HubsService {
  constructor(private readonly hubsRepository: HubsRepository) {}

  async findAllByUserId(userId: string, query: listHubsQuery): Promise<Hub[]> {
    return this.hubsRepository.findAllByUserId(userId, query);
  }

  // async create(data: HubInsert, userId: string): Promise<HubInsert> {
  //   // on vient chercher les valeurs avant de faire la transaction
  //   const [role, status] = await Promise.all([
  //     this.hubsRepository.findRoleByName(HubRole.ADMIN),
  //     this.hubsRepository.findStatusByName(HubStatus.VALIDER),
  //   ]);

  //   if (!role || !status) {
  //     // this.logger.error('Hub reference data missing (role or status)');
  //     throw new InternalServerErrorException();
  //   }

  //   const result = await this.hubsRepository.create(
  //     data,
  //     role.id,
  //     status.id,
  //     userId,
  //   );

  //   return result;
  // }

  // async getHubs(userId: string) {
  //   return await this.hubsRepository.findHubsByUserId(userId);
  // }
}
