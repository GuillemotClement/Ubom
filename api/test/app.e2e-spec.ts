import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';
import { configureApp } from '../src/configure-app.js';
import { NodeAdapter } from '@nestjs/platform-node';

describe('AppController (e2e)', () => {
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

  // it('/api/check-health (GET)', async () => {
  //   const res = await request(app.getHttpServer())
  //     .get('/api/check-health')
  //     .expect(200)
  //     .expect('Content-Type', /json/);

  //   // test la response envoyer par le serveur
  //   expect(res.body).toEqual({
  //     status: 'Server is running',
  //   });
  // });
});
