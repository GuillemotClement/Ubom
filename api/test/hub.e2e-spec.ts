import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Client } from 'pg';
import { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/configure-app.js';
import { NodeAdapter } from '@nestjs/platform-node';
import request from 'supertest';

const BASE_URL = '/api/hubs';

describe('Hub (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication(new NodeAdapter());
    configureApp(app);
    await app.init();
  });

  afterAll(async () => {
    await app?.close();
  });

  // PREPARE
  // créer un compte et retourne son cookie de session
  // TODO: passer cette méthode pour la rendre réutilisable
  const signUp = async (email: string): Promise<string> => {
    const res = await request(app.getHttpServer())
      .post('/api/auth/sign-up')
      .send({ email, password: 'Password' })
      .expect(201);

    const cookies = ([] as string[]).concat(res.headers['set-cookie'] ?? []);
    return cookies.find((c) => c.startsWith('__Host-sid='))!.split(';')[0];
  };

  // on vient créer un nouveau foyer
  const createHub = async (cookie: string, name: string): Promise<string> => {
    const res = await request(app.getHttpServer())
      .post(BASE_URL)
      .set('Cookie', cookie)
      .send({
        name,
        street: '12 rue du blavet',
        city: 'Melrand',
        country: 'Bretagne',
      })
      .expect(201);

    return res.body.id;
  };

  // SET PRINCIPAL =====================================
  const setPrincipal = (cookie: string, hubId: string) =>
    request(app.getHttpServer())
      .patch(`${BASE_URL}/${hubId}/principal`)
      .set('Cookie', cookie);

  describe('PATCH /api/hubs/${hubId}/principal', () => {
    it('should define principal hub', async () => {
      // ARRANGE: A est principal
      const cookie = await signUp('principal@hub.com');
      const hubA = await createHub(cookie, 'Foyer A');
      const hubB = await createHub(cookie, 'Foyer B');
      // le premier foyer est set principal
      await setPrincipal(cookie, hubA).expect(204);

      // ACT
      // on passe le second foyer comme principal
      await setPrincipal(cookie, hubB).expect(204);

      // ASSERT: on vérifie
      const { body } = await request(app.getHttpServer())
        .get(BASE_URL)
        .set('Cookie', cookie)
        .expect(200);

      expect(body).toHaveLength(2);
      expect(body).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ id: hubA, isPrincipal: false }),
          expect.objectContaining({ id: hubB, isPrincipal: true }),
        ]),
      );
    });

    it('should throw NotFound when user is not a valid member', async () => {
      const owner = await signUp('owner@hub.com');
      const stranger = await signUp('stranger@hub.com');
      const hubId = await createHub(owner, 'foyer priver');

      const res = await setPrincipal(stranger, hubId).expect(404);

      expect(res.body.message).toBe('Foyer introuvable');
    });

    it('sould throw NotFound if the user is not validate', async () => {
      const owner = await signUp('owner-pending@mail.com');
      const pending = await signUp('pending@hub.com');
      const hubId = await createHub(owner, 'Foyer');

      // demande a rejoindre le foyer
      await request(app.getHttpServer())
        .post(`${BASE_URL}/invitation/${hubId}`)
        .set('Cookie', pending)
        .expect(201);

      const res = await setPrincipal(pending, hubId).expect(404);
      expect(res.body.message).toBe('Foyer introuvable');
    });

    // TODO: terminer implementer le test
    // it('should not remove hub principal for other user', async () => {
    //   const alice = await signUp('alice@test.com');
    //   const bob = await signUp('bob@mail.com');
    //   const hubA = await createHub(alice, 'foyer a');
    //   const hubB = await createHub(bob, 'foyer b');

    // })
  });

  // beforeEach(async () => {
  //   await db.end();
  //   await app.close();
  // });

  // describe('POST /api/hubs/add', () => {
  //   it.todo('it should return new hub', async () => {});
  // });

  // describe('GET api/hubs', () => {
  //   it.todo('it should return hub for user', async () => {});
  // });

  // describe('GET api/hubs/{hubId}', async () => {
  //   it.todo('it should return detail for hub', async () => {});
  // });

  // describe('PUT /api/hubs/{hubId}', () => {
  //   it.todo('should update the hub', async () => {});
  // });

  // describe('DELETE /api/hubs/{hubId}', () => {
  //   it.todo('should delete hub', async () => {});
  // });
});
