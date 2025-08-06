import winston from 'winston';

export const formatUsername = (username: string): string => {
  try {
    return username.trim().toLowerCase();
  } catch (error) {
    winston.error('Error formatting username:', error);
    throw new Error('Username formatting failed');
  }
};

export const formatEmail = (email: string): string => {
  try {
    return email.trim().toLowerCase();
  } catch (error) {
    winston.error('Error formatting email:', error);
    throw new Error('Email formatting failed');
  }
};

export const formatContent = (content: string): string => {
  try {
    return content.trim();
  } catch (error) {
    winston.error('Error formatting content:', error);
    throw new Error('Content formatting failed');
  }
};