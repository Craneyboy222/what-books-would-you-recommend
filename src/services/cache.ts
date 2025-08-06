import Redis from 'ioredis';

const redis = new Redis({
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: parseInt(process.env.REDIS_PORT) || 6379
});

export const cacheMiddleware = async (req, res, next) => {
  const key = `cache:${req.originalUrl}`;
  const cachedResponse = await redis.get(key);
  if (cachedResponse) {
    res.send(JSON.parse(cachedResponse));
  } else {
    res.originalSend = res.send;
    res.send = (body) => {
      redis.set(key, JSON.stringify(body), 'EX', 60 * 5); // Cache for 5 minutes
      res.originalSend(body);
    };
    next();
  }
};

export default redis;