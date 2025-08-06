import NodeCache from 'node-cache';
import winston from 'winston';

const cache = new NodeCache();

export const setCache = (key: string, value: any, ttl: number): void => {
  try {
    cache.set(key, value, ttl);
    winston.info(`Cache set for key: ${key}`);
  } catch (error) {
    winston.error('Error setting cache:', error);
    throw new Error('Cache set operation failed');
  }
};

export const getCache = (key: string): any => {
  try {
    const value = cache.get(key);
    if (value) {
      winston.info(`Cache hit for key: ${key}`);
      return value;
    } else {
      winston.info(`Cache miss for key: ${key}`);
      return null;
    }
  } catch (error) {
    winston.error('Error getting cache:', error);
    throw new Error('Cache retrieval failed');
  }
};

export const clearCache = (): void => {
  try {
    cache.flushAll();
    winston.info('Cache cleared');
  } catch (error) {
    winston.error('Error clearing cache:', error);
    throw new Error('Cache clear operation failed');
  }
};