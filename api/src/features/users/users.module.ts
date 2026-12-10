import { Module } from '@nestjs/common';
import { UsersRepository } from './users.repository.js';
import { UsersService } from './users.service.js';
import { MeController } from './me.controller.js';

@Module({
  // les routes exposées
  controllers: [MeController],
  // qu'est ce que le module créer
  providers: [UsersRepository],
  // qu'est ce qui est partager par le module
  exports: [UsersRepository],
  // quel module a besoin ce module
  imports: [],
})
export class UsersModule {}
