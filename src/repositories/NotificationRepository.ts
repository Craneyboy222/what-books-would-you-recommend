import { Pool } from 'pg';
import { Notification } from '../models/Notification';

export class NotificationRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async createNotification(notification: Notification): Promise<Notification> {
    try {
      const result = await this.pool.query(
        'INSERT INTO Notifications (user_id, message, created_at) VALUES ($1, $2, NOW()) RETURNING *',
        [notification.userId, notification.message]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error('Error creating notification: ' + error.message);
    }
  }

  async getNotificationsByUserId(userId: number): Promise<Notification[]> {
    try {
      const result = await this.pool.query('SELECT * FROM Notifications WHERE user_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      throw new Error('Error retrieving notifications: ' + error.message);
    }
  }

  // Additional methods for updating and deleting notifications
}