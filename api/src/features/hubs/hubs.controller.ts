import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { HubsService } from './hubs.service.js';
import { CurrentUser } from '@nestjs/authentication';
import {
  type CreateHubDto,
  createHubSchema,
  invitationKeySchema,
  type listHubsQuery,
  listHubsQuerySchema,
  requestToJoinSchema,
  setPrincipalHubSchema,
  type UpdateHubDto,
  updateHubSchema,
} from './hubs.schema.js';
import z from 'zod';

// permet d'utiliser directement l'id dans le @Param
const hubId = { schema: z.uuid() };
const invitationKey = { schema: invitationKeySchema };
const requestToJoin = { schema: requestToJoinSchema };
const setPrincipalHub = { schema: setPrincipalHubSchema };

@Controller('hubs')
export class HubsController {
  constructor(private readonly hubsService: HubsService) {}

  @Get()
  findAllByUserId(
    @CurrentUser('id') userId: string,
    @Query({ schema: listHubsQuerySchema }) query: listHubsQuery,
  ) {
    return this.hubsService.findAllByUserId(userId, query);
  }

  @Get(':id')
  findOne(@CurrentUser('id') userId: string, @Param('id', hubId) id: string) {
    return this.hubsService.findOneById(userId, id);
  }

  @Post()
  create(
    @CurrentUser('id') userId: string,
    @Body({ schema: createHubSchema }) dto: CreateHubDto,
  ) {
    return this.hubsService.create(userId, dto);
  }

  @Patch(':id')
  update(
    @CurrentUser('id') userId: string,
    @Param('id', hubId) id: string,
    @Body({ schema: updateHubSchema }) dto: UpdateHubDto,
  ) {
    return this.hubsService.update(userId, id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@CurrentUser('id') userId: string, @Param('id', hubId) id: string) {
    return this.hubsService.remove(userId, id);
  }

  @Get('invitation/:key')
  findByInvitationKey(@Param('key', invitationKey) key: string) {
    return this.hubsService.findByInvitationKey(key);
  }

  @Patch('/:id/principal')
  @HttpCode(HttpStatus.NO_CONTENT)
  // TODO: ajouter un dto de response
  setPrincipalHub(
    @CurrentUser('id') userId: string,
    @Param('id', setPrincipalHub) hubId: string,
  ) {
    return this.hubsService.setPrincipalHub(userId, hubId);
  }

  @Post(':id/invitation')
  requestForJoinHub(
    @Param('id', requestToJoin) hubId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.hubsService.requestToJoin(userId, hubId);
  }
}
