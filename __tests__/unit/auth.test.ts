import { registerUser, loginUser } from '../services/auth';
import { expect, it, describe } from '@jest/globals';

describe('Authentication Service', () => {
  it('should register a user successfully', async () => {
    const user = { username: 'testuser', password: 'Test1234!', email: 'testuser@example.com' };
    const result = await registerUser(user);
    expect(result).toHaveProperty('id');
    expect(result.username).toBe(user.username);
  });

  it('should login a user successfully', async () => {
    const credentials = { username: 'testuser', password: 'Test1234!' };
    const result = await loginUser(credentials);
    expect(result).toHaveProperty('token');
  });
});