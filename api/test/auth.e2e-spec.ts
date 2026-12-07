import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { ThrottlerStorage, ThrottlerStorageService } from '@nestjs/throttler';
import { Client } from 'pg';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/configure-app.js';

// Set-Cookie → { access_token: 'access_token=...; Path=/; HttpOnly; ...' }
function getCookies(res: request.Response): Record<string, string> {
  const raw = res.headers['set-cookie'] as unknown as string[] | undefined;
  return Object.fromEntries((raw ?? []).map((c) => [c.split('=')[0], c]));
}

describe('Auth (e2e)', () => {
  let app: INestApplication<App>;
  let db: Client;

  const newUser = {
    email: 'test@mail.com',
    username: 'test',
    password: 'password123',
  };

  const baseUrl = '/api/auth';
  const urls = {
    loginUrl: `${baseUrl}/login`,
    registerUrl: `${baseUrl}/register`,
  };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    configureApp(app);
    await app.init();

    db = new Client({ connectionString: process.env.DATABASE_URL });
    await db.connect();
  });

  beforeEach(async () => {
    // chaque test part d'une base vide et d'un compteur de throttling à zéro
    await db.query('TRUNCATE user_session, users RESTART IDENTITY CASCADE');
    app.get<ThrottlerStorageService>(ThrottlerStorage).onApplicationShutdown();
  });

  afterAll(async () => {
    await db.end();
    await app.close();
  });

  describe('POST /api/auth/register', () => {
    it('should create the user, set auth cookies and hide the password', async () => {
      const res = await request(app.getHttpServer())
        .post('/api/auth/register')
        .send(newUser)
        .expect(201);

      // Body : l'utilisateur, sans secret
      expect(res.body).toMatchObject({
        email: newUser.email,
        username: newUser.username,
      });
      expect(res.body).not.toHaveProperty('password');
      expect(res.body).not.toHaveProperty('accessToken');

      // Cookies : les deux, avec les bons attributs de sécurité
      const cookies = getCookies(res);
      expect(cookies.access_token).toMatch(/HttpOnly/);
      expect(cookies.access_token).toMatch(/Secure/);
      expect(cookies.access_token).toMatch(/SameSite=Lax/i);
      expect(cookies.refresh_token).toMatch(/Path=\/api\/auth/);

      // Base : la session existe vraiment
      const { rowCount } = await db.query('SELECT 1 FROM user_session');
      expect(rowCount).toBe(1);
    });

    it('should reject an unknown field with 400', async () => {
      await request(app.getHttpServer())
        .post('/api/auth/register')
        .send({ ...newUser, isAdmin: true })
        .expect(400);
    });
  });

  describe('POST /api/auth/login', () => {
    beforeEach(async () => {
      // on vient créer un user avant chaque test
      await request(app.getHttpServer())
        .post(urls.registerUrl)
        .send(newUser)
        .expect(201);
    });

    const wrongCredentials = { email: newUser.email, password: 'bad-password' };

    it('should return 200, and the auth cookies', async () => {
      const res = await request(app.getHttpServer())
        .post(urls.loginUrl)
        .send({ email: newUser.email, password: newUser.password })
        .expect(200);

      expect(Object.keys(getCookies(res))).toEqual(
        expect.arrayContaining(['access_token', 'refresh_token']),
      );
    });

    it('accessToken should allow to request protected endpoint', async () => {
      const res = await request(app.getHttpServer())
        .post(urls.loginUrl)
        .send({ email: newUser.email, password: newUser.password })
        .expect(200);

      const cookies = getCookies(res);
      const accessCookie = cookies.access_token.split(';')[0];

      await request(app.getHttpServer())
        .get('/api/check-protected')
        .set('Cookie', accessCookie)
        .expect(200);
    });

    it('should return the same user as the one registered', async () => {
      // ARANGE: on garde la response du register
      const registered = await request(app.getHttpServer())
        .post(urls.registerUrl)
        .send({ ...newUser, email: 'other@mail.com', username: 'other' })
        .expect(201);

      const res = await request(app.getHttpServer())
        .post(urls.loginUrl)
        .send({ email: registered.body.email, password: newUser.password })
        .expect(200);

      expect(res.body).toEqual(registered.body);
    });

    it('should return 401 without any cookie on wrong password', async () => {
      // ACT: méme email, mais mauvais mot de passe
      const res = await request(app.getHttpServer())
        .post(urls.loginUrl)
        .send(wrongCredentials)
        .expect(401);

      // ASSERT: on vérifie qu'aucune session n'est ouverte
      expect(res.headers['set-cookie']).toBeUndefined();
    });

    it('should return 429 on the 6th attempt with a minute', async () => {
      // envoie les 5 requete pour epuiser le nombres de tentative
      for (let attempt = 1; attempt <= 5; attempt++) {
        await request(app.getHttpServer())
          .post(urls.loginUrl)
          .send(wrongCredentials)
          .expect(401);
      }

      // 6eme tentative qui declenche l'erreur
      // on utilise le bon password pour verifier si c'est refusé quand meme
      const res = await request(app.getHttpServer())
        .post(urls.loginUrl)
        .send({ email: newUser.email, password: newUser.password })
        .expect(429);

      expect(res.headers['set-cookie']).toBeUndefined();
    });

    it('should return 401 with same message for credentials invalid', async () => {
      const unknowEmail = await request(app.getHttpServer())
        .post(urls.loginUrl)
        .send({ email: 'invalid@mail.com', password: newUser.password })
        .expect(401);

      const wrongPassword = await request(app.getHttpServer())
        .post(urls.loginUrl)
        .send({ email: newUser.email, password: 'wrong-password' })
        .expect(401);

      expect(unknowEmail.body).toEqual(wrongPassword.body);
      expect(unknowEmail.body.message).toEqual('invalid credentials');
      expect(unknowEmail.headers['set-cookie']).toBeUndefined();
    });
  });
});
