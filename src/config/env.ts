import dotenv from 'dotenv';
dotenv.config();

export const ENV = process.env.NODE_ENV || 'development';
export const PORT = parseInt(process.env.PORT) || 3000;
export const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';
export const DB_URL = process.env.DB_URL || 'postgresql://localhost:5432/bookquest';
export const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';
export const LOG_LEVEL = process.env.LOG_LEVEL || 'info';