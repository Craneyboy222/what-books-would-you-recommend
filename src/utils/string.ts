import winston from 'winston';

export const capitalizeFirstLetter = (string: string): string => {
  try {
    return string.charAt(0).toUpperCase() + string.slice(1);
  } catch (error) {
    winston.error('Error capitalizing string:', error);
    throw new Error('String capitalization failed');
  }
};

export const truncateString = (string: string, length: number): string => {
  try {
    return string.length > length ? string.substring(0, length) + '...' : string;
  } catch (error) {
    winston.error('Error truncating string:', error);
    throw new Error('String truncation failed');
  }
};