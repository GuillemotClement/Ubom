import { Test, TestingModule } from '@nestjs/testing';
import { HubsController } from '../hubs.controller.js';
import { HubInsert } from '../hubs.model.js';

describe('HubsController', () => {
  let controller: HubsController;

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [HubsController],
      providers: [],
    });

    controller = module.get(HubsController);
  });

  // START TEST ====================================
  interface HubMember {
    userId: number;
    username: string;
    role: string;
    status: string;
    isOwner: boolean;
    addedAt: Date;
    updatedAt: Date;
    isPrincipal: Boolean;
  }

  interface Hub {
    id: number;
    name: string;
    street: string;
    city: string;
    country: string;
    cretedAt: Date;
    updateAt: Date;
    members: HubMember[];
  }

  describe('create()', () => {
    it('should delegate to HubsService and return new hubs', async () => {
      // const date = new Date();

      // const hub: HubInsert = {
      //   name: 'test-hub',
      //   street: '5, rue du test',
      //   city: 'ville de test',
      //   country: 'pays de test',
      // };

      // const user = {
      //   id: 1,
      //   username: 'test',
      //   email: 'test@mail.com',
      // };

      // const expected = {
      //   ...hub,
      // };

      // const result = await controller.create(hub, user.id);

      // expect(result).toStrictEqual();
    });
  });
});
