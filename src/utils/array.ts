import winston from 'winston';

export const uniqueArray = <T>(array: T[]): T[] => {
  try {
    return Array.from(new Set(array));
  } catch (error) {
    winston.error('Error creating unique array:', error);
    throw new Error('Unique array creation failed');
  }
};

export const chunkArray = <T>(array: T[], size: number): T[][] => {
  try {
    const result: T[][] = [];
    for (let i = 0; i < array.length; i += size) {
      result.push(array.slice(i, i + size));
    }
    return result;
  } catch (error) {
    winston.error('Error chunking array:', error);
    throw new Error('Array chunking failed');
  }
};