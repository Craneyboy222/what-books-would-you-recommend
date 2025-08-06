import { Logger } from '../utils/logger';

export class NotificationService {
  async sendNotification(userId: number, message: string) {
    try {
      Logger.info(`Sending notification to user ${userId}: ${message}`);
      // Logic for sending real-time notification
    } catch (error) {
      Logger.error('Error sending notification', error);
      throw new Error('Could not send notification');
    }
  }
}