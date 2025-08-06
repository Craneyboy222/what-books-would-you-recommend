import request from 'supertest';
import app from '../app';
import { expect, it, describe } from '@jest/globals';

describe('API Endpoints', () => {
  it('GET /api/questions should return a list of questions', async () => {
    const response = await request(app).get('/api/questions');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  it('POST /api/questions should create a new question', async () => {
    const question = { user_id: 1, content: 'What is the capital of France?' };
    const response = await request(app).post('/api/questions').send(question);
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });
});