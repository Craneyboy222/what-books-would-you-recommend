import { Pool } from 'pg';
import { logError } from './logger';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const query = async (text: string, params?: any[]): Promise<any> => {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log('executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (err) {
    logError('Error executing query', { text, err });
    throw err;
  }
};

export const getClient = async (): Promise<any> => {
  try {
    const client = await pool.connect();
    return client;
  } catch (err) {
    logError('Error getting client from pool', err);
    throw err;
  }
};