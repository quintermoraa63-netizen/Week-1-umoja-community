import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('Communities API (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('POST /api/communities - should create a community', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Umoja Developers',
        description: 'A community for software developers.',
        type: 'Technology',
      })
      .expect(201);

    expect(response.body.id).toBeDefined();
    expect(response.body.name).toBe('Umoja Developers');
  });

  it('GET /api/communities - should retrieve all communities', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Umoja Developers',
        description: 'A community for developers.',
        type: 'Technology',
      });

    const response = await request(app.getHttpServer())
      .get('/api/communities')
      .expect(200);

    expect(response.body).toHaveLength(1);
    expect(response.body[0].name).toBe('Umoja Developers');
  });

  it('GET /api/communities?search=umoja - should search by name', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Umoja Developers',
        description: 'A community for developers.',
        type: 'Technology',
      });

    const response = await request(app.getHttpServer())
      .get('/api/communities?search=umoja')
      .expect(200);

    expect(response.body).toHaveLength(1);
    expect(response.body[0].name).toBe('Umoja Developers');
  });

  it('GET /api/communities/:id - should retrieve a community by ID', async () => {
    const created = await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Umoja Developers',
        description: 'A community for developers.',
        type: 'Technology',
      });

    const response = await request(app.getHttpServer())
      .get(`/api/communities/${created.body.id}`)
      .expect(200);

    expect(response.body.id).toBe(created.body.id);
  });

  it('GET /api/communities/:id - should return 404 when community is missing', async () => {
    await request(app.getHttpServer())
      .get('/api/communities/12345')
      .expect(404);
  });
});