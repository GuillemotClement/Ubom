import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { PasswordHasher } from '@nestjs/authentication';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { Pool } from 'pg';
import { NodeAdapter } from '@nestjs/platform-node';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/configure-app.js';

const FRONT = 'http://localhost:5173';
const PASSWORD = 'Motdepasse123!';

/** Le cookie de session posé par la réponse, prêt à renvoyer (`__Host-sid=…`). */
function sessionCookie(res: request.Response): string | undefined {
  const cookies = ([] as string[]).concat(res.headers['set-cookie'] ?? []);
  return cookies
    .find((cookie) => cookie.startsWith('__Host-sid='))
    ?.split(';')[0];
}

describe('Auth par cookie de session (e2e)', () => {
  let app: INestApplication<App>;
  let pool: Pool;
  let n = 0;
  const email = () => `user${++n}@ubom.dev`;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      // le coût par défaut du hash (~0,3 s, 128 Mio) ralentirait la suite
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      .compile();
    // même adaptateur HTTP que main.ts
    app = moduleRef.createNestApplication(new NodeAdapter());
    configureApp(app);
    await app.init();
    pool = new Pool({ connectionString: process.env.DATABASE_URL });
  });

  afterAll(async () => {
    await pool?.end();
    await app?.close();
  });

  const signUp = (address: string, password = PASSWORD) =>
    request(app.getHttpServer())
      .post('/api/auth/sign-up')
      .send({ email: address, password });

  const signIn = (address: string, password = PASSWORD) =>
    request(app.getHttpServer())
      .post('/api/auth/sign-in')
      .send({ email: address, password });

  const me = (cookie?: string) => {
    const req = request(app.getHttpServer()).get('/api/me');
    return cookie ? req.set('Cookie', cookie) : req;
  };

  describe('POST /api/auth/sign-up', () => {
    it("crée le compte, pose un cookie httpOnly et renvoie l'utilisateur sans jeton ni hash", async () => {
      const address = email();
      const res = await signUp(address).expect(201);

      const setCookie = ([] as string[]).concat(res.headers['set-cookie']);
      const cookie = setCookie.find((c) => c.startsWith('__Host-sid='));
      expect(cookie).toMatch(/HttpOnly/i);
      expect(cookie).toMatch(/Secure/i);
      expect(cookie).toMatch(/SameSite=Lax/i);

      expect(res.body).toEqual({
        id: expect.any(String),
        email: address,
        createdAt: expect.any(String),
        updatedAt: expect.any(String),
        emailVerified: false,
        role: 'user',
      });

      // la session est en base, sous le hash du jeton, jamais le jeton brut
      const token = sessionCookie(res)!.split('=')[1];
      const { rows } = await pool.query(
        'SELECT id FROM sessions WHERE user_id = $1',
        [res.body.id],
      );
      expect(rows).toHaveLength(1);
      expect(rows[0].id).not.toBe(token);
    });

    it('refuse un email déjà inscrit (409), quelle que soit la casse', async () => {
      const address = email();
      await signUp(address).expect(201);
      await signUp(address.toUpperCase()).expect(409);
    });

    it('refuse un corps invalide (400) sans poser de cookie', async () => {
      const res = await signUp('pas-un-email', 'court').expect(400);
      expect(res.headers['set-cookie']).toBeUndefined();
    });
  });

  describe('POST /api/auth/sign-in', () => {
    it("ouvre une session et renvoie l'utilisateur", async () => {
      const address = email();
      await signUp(address).expect(201);

      const res = await signIn(address).expect(200);
      expect(sessionCookie(res)).toBeDefined();
      expect(res.body).toMatchObject({ email: address, role: 'user' });
      expect(res.body).not.toHaveProperty('passwordHash');
    });

    it('répond pareil (401) pour un mauvais mot de passe et un email inconnu', async () => {
      const address = email();
      await signUp(address).expect(201);

      const wrongPassword = await signIn(address, 'mauvais-mot-de-passe');
      const unknown = await signIn(email());

      expect(wrongPassword.status).toBe(401);
      expect(unknown.status).toBe(401);
      expect(wrongPassword.body).toEqual(unknown.body);
      expect(wrongPassword.headers['set-cookie']).toBeUndefined();
    });

    it("accepte une connexion depuis l'origine du front", async () => {
      const address = email();
      await signUp(address).expect(201);
      await signIn(address).set('Origin', FRONT).expect(200);
    });

    it('refuse une connexion envoyée depuis un autre site (403)', async () => {
      const address = email();
      await signUp(address).expect(201);
      await signIn(address)
        .set('Origin', 'https://evil.example')
        .set('Sec-Fetch-Site', 'cross-site')
        .expect(403);
    });
  });

  describe('GET /api/me', () => {
    it('répond 401 sans cookie', async () => {
      await me().expect(401);
    });

    it("renvoie l'utilisateur du cookie", async () => {
      const address = email();
      const cookie = sessionCookie(await signUp(address).expect(201));

      const res = await me(cookie).expect(200);
      expect(res.body).toMatchObject({ email: address, role: 'user' });
      expect(res.body).not.toHaveProperty('passwordHash');
    });

    it('répond 401 avec un cookie inconnu', async () => {
      await me('__Host-sid=inconnu').expect(401);
    });
  });

  describe('POST /api/auth/sign-out', () => {
    it('termine la session : le cookie ne permet plus rien', async () => {
      const cookie = sessionCookie(await signUp(email()).expect(201));
      await me(cookie).expect(200);

      const res = await request(app.getHttpServer())
        .post('/api/auth/sign-out')
        .set('Cookie', cookie!)
        .expect(204);
      // le navigateur reçoit l'ordre d'effacer le cookie
      expect(([] as string[]).concat(res.headers['set-cookie'])).toEqual(
        expect.arrayContaining([expect.stringMatching(/^__Host-sid=;/)]),
      );

      await me(cookie).expect(401);
    });

    it('répond 401 sans session', async () => {
      await request(app.getHttpServer())
        .post('/api/auth/sign-out')
        .expect(401);
    });
  });
});
