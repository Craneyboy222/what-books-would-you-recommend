import request from 'supertest';
import app from '../../app';
import { expect, it, describe } from '@jest/globals';

describe('Authentication Integration Tests', () => {
  it('should register and login a user successfully', async () => {
    const user = { username: 'integrationUser', password: 'Intgr123!', email: 'integration@example.com' };
    await request(app).post('/api/auth/register').send(user).expect(201);
    const response = await request(app).post('/api/auth/login').send({ username: 'integrationUser', password: 'Intgr123!' }).expect(200);
    expect(response.body).toHaveProperty('token');
  });
});