import { Pool } from 'pg';
import { Logger } from '../utils/logger';

const pool = new Pool();

export class ReviewService {
  async createReview(userId: number, productId: number, rating: number, comment: string) {
    try {
      const result = await pool.query(
        'INSERT INTO Reviews (user_id, product_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING id',
        [userId, productId, rating, comment]
      );
      return result.rows[0];
    } catch (error) {
      Logger.error('Error creating review', error);
      throw new Error('Could not create review');
    }
  }

  async getReviewById(reviewId: number) {
    try {
      const result = await pool.query('SELECT * FROM Reviews WHERE id = $1', [reviewId]);
      return result.rows[0];
    } catch (error) {
      Logger.error('Error fetching review by ID', error);
      throw new Error('Could not fetch review');
    }
  }
}