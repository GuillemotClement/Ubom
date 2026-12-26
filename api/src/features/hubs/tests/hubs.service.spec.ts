import { Test, TestingModule } from '@nestjs/testing';
import { HubsService } from '../hubs.service.js';
import { HubsRepository } from '../hubs.repository.js';
import { NotFoundException } from '@nestjs/common';

// mock du repository
const hubRepository = {
  isValidateMember: vi.fn(),
  setPrincipalHub: vi.fn(),
};

describe('HubsService', () => {
  let service: HubsService;

  beforeEach(async () => {
    vi.resetAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        HubsService,
        { provide: HubsRepository, useValue: hubRepository },
      ],
    }).compile();

    service = module.get<HubsService>(HubsService);
  });

  describe('setPrincipalHub', () => {
    const user = 'user-1';
    const hub = 'hub-1';
    it('should set hub principal', async () => {
      // ARRANGE: etat de départ
      // on définit la réponse de la méthode mocker
      hubRepository.isValidateMember.mockResolvedValue(true);

      // ACT: appel de la méthode tester
      await service.setPrincipalHub(user, hub);

      expect(hubRepository.isValidateMember).toHaveBeenCalledExactlyOnceWith(
        user,
        hub,
      );
      expect(hubRepository.setPrincipalHub).toHaveBeenCalledExactlyOnceWith(
        user,
        hub,
      );
    });

    it('should throw NotFoundException if user is not a validated member', async () => {
      hubRepository.isValidateMember.mockResolvedValue(false);

      await expect(service.setPrincipalHub(user, hub)).rejects.toThrow(
        NotFoundException,
      );

      expect(hubRepository.setPrincipalHub).not.toHaveBeenCalled();
    });
  });
});
