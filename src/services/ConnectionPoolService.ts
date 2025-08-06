import { Pool } from 'pg';
import { DATABASE_CONFIG } from '../config';

class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool(DATABASE_CONFIG);
  }

  getPool(): Pool {
    return this.pool;
  }

  closePool(): Promise<void> {
    return this.pool.end();
  }
}

export default new ConnectionPoolService();
