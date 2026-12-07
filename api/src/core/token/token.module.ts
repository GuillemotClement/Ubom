import { Module } from '@nestjs/common';
import { TokenService } from './token.service.js';
import { TokenRepository } from './token.repository.js';

@Module({
  // les éléments que partage ce module. => définis lAPI publique du module, on expose le minimum
  exports: [TokenService],
  // les éléments que ce module crée et possède. Peut contenir des éléments privé uniquement pour ce module.
  providers: [TokenService, TokenRepository],
})
export class TokenModule {}
