import { Pool } from 'pg';

const pool = new Pool({
    max: 20,
    connectionString: process.env.DATABASE_URL,
    idleTimeoutMillis: 30000
});

export function getConnection() {
    return pool.connect();
}

export async function query(text: string, params?: any[]) {
    const client = await pool.connect();
    try {
        const res = await client.query(text, params);
        return res;
    } catch (err) {
        console.error('Error executing query:', err.stack);
        throw err;
    } finally {
        client.release();
    }
}