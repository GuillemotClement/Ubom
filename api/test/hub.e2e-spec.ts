import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Client } from 'pg';
import { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/configure-app.js';

describe('Hub (e2e)', () => {
  let app: INestApplication<App>;
  let db: Client;

  const baseUrl = '/api/hubs';
  const urls = {
    create: `${baseUrl}/add`,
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
    await db.end();
    await app.close();
  });

  describe('POST /api/hubs/add', () => {
    it.todo('it should return new hub', async () => {});
  });

  describe('GET api/hubs', () => {
    it.todo('it should return hub for user', async () => {});
  });

  describe('GET api/hubs/{hubId}', async () => {
    it.todo('it should return detail for hub', async () => {});
  });

  describe('PUT /api/hubs/{hubId}', () => {
    it.todo('should update the hub', async () => {});
  });

  describe('DELETE /api/hubs/{hubId}', () => {
    it.todo('should delete hub', async () => {});
  });
});
