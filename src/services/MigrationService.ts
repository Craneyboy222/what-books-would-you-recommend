import { Migration } from 'some-migration-library';
import { migrations } from '../lib/migrations';

class MigrationService {
  async runMigrations(): Promise<void> {
    try {
      for (const migration of migrations) {
        await Migration.run(migration);
      }
      console.log('Migrations completed successfully.');
    } catch (err) {
      console.error('Migration error:', err);
      throw err;
    }
  }
}

export default new MigrationService();
