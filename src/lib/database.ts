import { Pool } from 'pg';
import { DATABASE_CONFIG } from '../config';

const pool = new Pool(DATABASE_CONFIG);

const query = async (text: string, params?: any[]) => {
  const client = await pool.connect();
  try {
    const res = await client.query(text, params);
    return res.rows;
  } catch (err) {
    console.error('Query error:', err);
    throw err;
  } finally {
    client.release();
  }
};

export { query, pool };
