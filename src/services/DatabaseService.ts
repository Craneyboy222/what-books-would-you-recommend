import { Pool } from 'pg';
import { DATABASE_CONFIG } from '../config';

class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool(DATABASE_CONFIG);
  }

  async query(text: string, params?: any[]): Promise<any> {
    const client = await this.pool.connect();
    try {
      const res = await client.query(text, params);
      return res.rows;
    } catch (err) {
      console.error('Database query error:', err);
      throw err;
    } finally {
      client.release();
    }
  }

  async transaction(callback: (client: any) => Promise<void>): Promise<void> {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      await callback(client);
      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK');
      console.error('Transaction error:', err);
      throw err;
    } finally {
      client.release();
    }
  }
}

export default new DatabaseService();
