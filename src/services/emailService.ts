import nodemailer from 'nodemailer';
import { Logger } from '../utils/logger';

const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
  auth: {
    user: 'user@example.com',
    pass: 'password'
  }
});

export class EmailService {
  async sendEmail(to: string, subject: string, text: string) {
    try {
      await transporter.sendMail({ from: 'no-reply@example.com', to, subject, text });
    } catch (error) {
      Logger.error('Error sending email', error);
      throw new Error('Could not send email');
    }
  }
}