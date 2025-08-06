import { Pool } from 'pg';
import { Logger } from '../utils/logger';

const pool = new Pool();

export class CategoryService {
  async createCategory(name: string) {
    try {
      const result = await pool.query(
        'INSERT INTO Categories (name) VALUES ($1) RETURNING id',
        [name]
      );
      return result.rows[0];
    } catch (error) {
      Logger.error('Error creating category', error);
      throw new Error('Could not create category');
    }
  }

  async getCategoryById(categoryId: number) {
    try {
      const result = await pool.query('SELECT * FROM Categories WHERE id = $1', [categoryId]);
      return result.rows[0];
    } catch (error) {
      Logger.error('Error fetching category by ID', error);
      throw new Error('Could not fetch category');
    }
  }
}