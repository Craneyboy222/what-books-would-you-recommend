import Redis from 'ioredis';

/**
 * Cache service using Redis for caching frequently accessed data.
 */
class CacheService {
  private redisClient: Redis.Redis;

  constructor() {
    this.redisClient = new Redis();
  }

  /**
   * Function to set a cache entry.
   * @param key Cache key
   * @param value Cache value
   * @param ttl Time to live in seconds
   */
  async setCache(key: string, value: any, ttl: number) {
    try {
      await this.redisClient.set(key, JSON.stringify(value), 'EX', ttl);
    } catch (error) {
      console.error('Error setting cache:', error);
    }
  }

  /**
   * Function to get a cache entry.
   * @param key Cache key
   */
  async getCache(key: string) {
    try {
      const data = await this.redisClient.get(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting cache:', error);
      return null;
    }
  }
}

export default new CacheService();