import { Client } from 'pg';

export async function seedDatabase(seedingFunction: (client: Client) => Promise<void>): Promise<void> {
    const client = new Client();
    try {
        await client.connect();
        await client.query('BEGIN');
        await seedingFunction(client);
        await client.query('COMMIT');
        console.log('Database successfully seeded.');
    } catch (error) {
        await client.query('ROLLBACK');
        console.error('Error during seeding:', error);
        throw error;
    } finally {
        await client.end();
    }
}