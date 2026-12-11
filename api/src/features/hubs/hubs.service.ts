import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Hub } from './hubs.model.js';
import { HubsRepository } from './hubs.repository.js';
import { HUB_ROLE, HUB_STATUS } from './hubs.enum.js';
import { CreateHubDto, listHubsQuery, UpdateHubDto } from './hubs.schema.js';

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

  async update(userId: string, hubId: string, dto: UpdateHubDto): Promise<Hub> {
    // TODO: user doit aussi être admin du foyer

    return this.hubsRepository.update(userId, hubId, dto);
  }

  async remove(userId: string, hubId: string): Promise<void> {
    // TODO: user doit etre proprietaire et avoir definis un successeur si plusieurs membres

    return this.hubsRepository.remove(userId, hubId);
  }
}
