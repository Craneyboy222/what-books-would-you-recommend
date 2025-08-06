import request from 'supertest';
import app from '../../app';
import { expect, it, describe } from '@jest/globals';

describe('User Integration Tests', () => {
  it('should retrieve a user profile', async () => {
    const response = await request(app).get('/api/users/1');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('username');
  });
});