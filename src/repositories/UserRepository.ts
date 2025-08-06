import { Pool } from 'pg';
import { User } from '../models/User';

export class UserRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async createUser(user: User): Promise<User> {
    try {
      const result = await this.pool.query(
        'INSERT INTO Users (username, password_hash, email, region) VALUES ($1, $2, $3, $4) RETURNING *',
        [user.username, user.passwordHash, user.email, user.region]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error('Error creating user: ' + error.message);
    }
  }

  async getUserById(id: number): Promise<User | null> {
    try {
      const result = await this.pool.query('SELECT * FROM Users WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      throw new Error('Error retrieving user: ' + error.message);
    }
  }

  // Additional methods for updating and deleting users
}