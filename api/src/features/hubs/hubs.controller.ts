import { Body, Controller, Get, Post } from '@nestjs/common';
import { HubsService } from './hubs.service.js';
import { CurrentUser } from '@nestjs/authentication';
import { type CreateHubDto, createHubSchema } from './hubs.schema.js';
import type { UserSelect } from '../users/users.model..js';

@Controller('hubs')
export class HubsController {
  constructor(private readonly hubsService: HubsService) {}

  @Post('create')
  async create(
    @Body({ schema: createHubSchema }) body: CreateHubDto,
    @CurrentUser('id') userId: string,
  ) {
    const hubs = await this.hubsService.create(body, userId);
    return hubs;
  }

  @Get('')
  async get(@CurrentUser('id') userId: UserSelect) {
    const hubs = await this.hubsService.getHubs(userId);
    return hubs;
  }
}
