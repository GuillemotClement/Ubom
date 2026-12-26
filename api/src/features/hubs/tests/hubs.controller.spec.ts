import { Test, TestingModule } from '@nestjs/testing';
import { HubsController } from '../hubs.controller.js';
import { HubsService } from '../hubs.service.js';

const hubService = {
  setPrincipalHub: vi.fn(),
};

describe('HubsController', () => {
  let controller: HubsController;

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [HubsController],
      providers: [{ provide: HubsService, useValue: hubService }],
    }).compile();

    controller = module.get(HubsController);
  });

  describe('setPrincipalHub', () => {
    it('should delegate to HubService with userId and hubId', async () => {
      await controller.setPrincipalHub('user-id', 'hub-id');

      expect(hubService.setPrincipalHub).toHaveBeenCalledExactlyOnceWith(
        'user-id',
        'hub-id',
      );
    });
  });
});
