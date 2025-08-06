import { format, parseISO } from 'date-fns';
import winston from 'winston';

export const formatDate = (date: Date, formatString: string): string => {
  try {
    return format(date, formatString);
  } catch (error) {
    winston.error('Error formatting date:', error);
    throw new Error('Date formatting failed');
  }
};

export const parseDate = (dateString: string): Date => {
  try {
    return parseISO(dateString);
  } catch (error) {
    winston.error('Error parsing date:', error);
    throw new Error('Date parsing failed');
  }
};