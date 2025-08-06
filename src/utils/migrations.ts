import { Client } from 'pg';

export async function runMigration(query: string): Promise<void> {
    const client = new Client();
    try {
        await client.connect();
        await client.query('BEGIN');
        await client.query(query);
        await client.query('COMMIT');
        console.log('Migration successfully executed.');
    } catch (error) {
        await client.query('ROLLBACK');
        console.error('Error executing migration:', error);
        throw error;
    } finally {
        await client.end();
    }
}