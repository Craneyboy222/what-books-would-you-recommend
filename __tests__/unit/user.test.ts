import { getUserProfile } from '../services/user';
import { expect, it, describe } from '@jest/globals';

describe('User Service', () => {
  it('should retrieve user profile successfully', async () => {
    const userId = 1;
    const result = await getUserProfile(userId);
    expect(result).toHaveProperty('username');
    expect(result).toHaveProperty('email');
  });
});