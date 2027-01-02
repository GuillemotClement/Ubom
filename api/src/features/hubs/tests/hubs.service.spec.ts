import { Test, TestingModule } from '@nestjs/testing';
import { HubsService } from '../hubs.service.js';
import { HubsRepository } from '../hubs.repository.js';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { buildHub } from './hub.factory.js';

// mock du repository
const hubRepository = {
  isValidateMember: vi.fn(),
  setPrincipalHub: vi.fn(),
  findById: vi.fn(),
  requestToJoin: vi.fn(),
  findUserStatusForHub: vi.fn(),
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

  // describe('setPrincipalHub', () => {
  //   const user = 'user-1';
  //   const hub = 'hub-1';
  //   //     it('should set hub principal', async () => {
  //   //       // ARRANGE: etat de départ
  //   //       // on définit la réponse de la méthode mocker
  //   //       hubRepository.isValidateMember.mockResolvedValue(true);
  //   //
  //   //       // ACT: appel de la méthode tester
  //   //       await service.setPrincipalHub(user, hub);
  //   //
  //   //       expect(hubRepository.isValidateMember).toHaveBeenCalledExactlyOnceWith(
  //   //         user,
  //   //         hub,
  //   //       );
  //   //       expect(hubRepository.setPrincipalHub).toHaveBeenCalledExactlyOnceWith(
  //   //         user,
  //   //         hub,
  //   //       );
  //   //     });
  //   //
  //   //     it('should throw NotFoundException if user is not a validated member', async () => {
  //   //       hubRepository.isValidateMember.mockResolvedValue(false);
  //   //
  //   //       await expect(service.setPrincipalHub(user, hub)).rejects.toThrow(
  //   //         NotFoundException,
  //   //       );
  //   //
  //   //       expect(hubRepository.setPrincipalHub).not.toHaveBeenCalled();
  //   //     });
  // });

  describe('requestToJoin', () => {
    it('should create a join request when user has no request for this hub', async () => {
      // ARRANGE
      // prépare le hub et mock la réponse
      const hub = buildHub({ id: 'hub-1' });
      hubRepository.findById.mockResolvedValue(hub);
      // vérifie si user a déjà une ligne dans le foyer
      hubRepository.findUserStatusForHub.mockResolvedValue(undefined);
      hubRepository.requestToJoin.mockResolvedValue(true);

      // méthode que l'on doit tester
      await service.requestToJoin('user-1', hub.id);

      // on vérifie simplement que la méthode du repository est appeler
      expect(hubRepository.requestToJoin).toHaveBeenCalledExactlyOnceWith(
        'user-1',
        hub.id,
      );
    });

    it('should throw NotFoundException when hub is not found', async () => {
      // ARRANGE
      // on mock un hub non trouvé
      hubRepository.findById.mockResolvedValue(undefined);

      // ACT + ASSERT
      await expect(service.requestToJoin('user-id', 'hub-id')).rejects.toThrow(
        new NotFoundException('Foyer introuvable'),
      );

      // ASSERT: rien d'écrit
      expect(hubRepository.requestToJoin).not.toHaveBeenCalled();
    });

    it.each(['waiting', 'validate', 'refused'] as const)(
      'should throw ConflictException when user is "%s"',
      async (status) => {
        const hub = buildHub({ id: 'hub-1' });
        hubRepository.findById.mockResolvedValue(hub);
        hubRepository.findUserStatusForHub.mockResolvedValue(status);

        // ACT + ASSERT
        await expect(service.requestToJoin('user-1', hub.id)).rejects.toThrow(
          new ConflictException('Vous avez déjà une demande pour ce foyer'),
        );

        // ASSERT: rien n'as été écrit
        expect(hubRepository.requestToJoin).not.toHaveBeenCalled();
      },
    );

    it('should throw ConflictException when simultaneous request already created the row', async () => {
      // ARRANGE: aucune demande à la lecture
      const hub = buildHub({ id: 'hub-1' });
      hubRepository.findById.mockResolvedValue(hub);
      hubRepository.findUserStatusForHub.mockResolvedValue(undefined);
      // ... une autre requete vient créer la ligne avant l'insertion
      hubRepository.requestToJoin.mockResolvedValue(false);

      await expect(service.requestToJoin('user-1', hub.id)).rejects.toThrow(
        new ConflictException('Vous avez déjà une demande pour ce foyer'),
      );

      expect(hubRepository.requestToJoin).toHaveBeenCalledExactlyOnceWith(
        'user-1',
        hub.id,
      );
    });
  });
});
