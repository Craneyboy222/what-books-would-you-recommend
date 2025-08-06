import { Pool } from 'pg';
import { AuditLog } from '../models/AuditLog';

export class AuditLogRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async logAction(auditLog: AuditLog): Promise<AuditLog> {
    try {
      const result = await this.pool.query(
        'INSERT INTO AuditLogs (user_id, action, details, created_at) VALUES ($1, $2, $3, NOW()) RETURNING *',
        [auditLog.userId, auditLog.action, auditLog.details]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error('Error logging action: ' + error.message);
    }
  }

  async getLogs(): Promise<AuditLog[]> {
    try {
      const result = await this.pool.query('SELECT * FROM AuditLogs ORDER BY created_at DESC');
      return result.rows;
    } catch (error) {
      throw new Error('Error retrieving logs: ' + error.message);
    }
  }

  // Additional methods for filtering logs by user, action, etc.
}