import DatabaseService from './DatabaseService';

class SeedingService {
  async seedData(): Promise<void> {
    try {
      await DatabaseService.transaction(async (client) => {
        // Add seeding logic here, e.g., inserting initial data
        await client.query('INSERT INTO Users (username, password_hash, email, region) VALUES ($1, $2, $3, $4)', ['admin', 'hashedpassword', 'admin@example.com', 'US']);
      });
      console.log('Seeding completed successfully.');
    } catch (err) {
      console.error('Seeding error:', err);
      throw err;
    }
  }
}

export default new SeedingService();
