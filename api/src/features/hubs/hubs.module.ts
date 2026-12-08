import { Module } from '@nestjs/common';
import { HubsRepository } from './hubs.repository.js';
import { HubsService } from './hubs.service.js';
import { HubsController } from './hubs.controller.js';

@Module({
  providers: [HubsRepository, HubsService],
  controllers: [HubsController],
  exports: [],
  imports: [],
})
export class HubsModule {}
