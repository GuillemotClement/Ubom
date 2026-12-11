import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Hub, HubInsert } from './hubs.model.js';
import { HubsRepository } from './hubs.repository.js';
import { HUB_ROLE, HUB_STATUS, HubRole, HubStatus } from './hubs.enum.js';
import { CreateHubDto, listHubsQuery } from './hubs.schema.js';

@Injectable()
export class HubsService {
  constructor(private readonly hubsRepository: HubsRepository) {}

  async findAllByUserId(userId: string, query: listHubsQuery): Promise<Hub[]> {
    return this.hubsRepository.findAllByUserId(userId, query);
  }

  async findOneById(userId: string, hubId: string): Promise<Hub> {
    const hub = await this.hubsRepository.findOneById(userId, hubId);

    if (!hub) {
      throw new NotFoundException('not found');
    }
    return hub;
  }

  async create(userId: string, dto: CreateHubDto): Promise<Hub> {
    const [role, status] = await Promise.all([
      this.hubsRepository.findRoleByName(HUB_ROLE.ADMIN),
      this.hubsRepository.findStatusByName(HUB_STATUS.VALIDER),
    ]);

    if (!role || !status) {
      throw new InternalServerErrorException();
    }

    return await this.hubsRepository.create(dto, role.id, status.id, userId);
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
