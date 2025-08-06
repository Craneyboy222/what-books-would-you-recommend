import request from 'supertest';
import { app } from '../src/app';
import { db } from '../src/db';

describe('Database Integration Tests', () => {
  beforeAll(async () => {
    await db.connect();
  });

  afterAll(async () => {
    await db.disconnect();
  });

  test('GET /api/questions should return a list of questions', async () => {
    const response = await request(app).get('/api/questions');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  test('POST /api/questions should create a new question', async () => {
    const response = await request(app)
      .post('/api/questions')
      .send({ user_id: 1, content: 'Integration test question?' });
    expect(response.status).toBe(201);
    expect(response.body.id).toBeDefined();
  });
});