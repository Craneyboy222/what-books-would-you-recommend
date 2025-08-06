import { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';

// Database connection pool
const pool = new Pool();

// JWT Secret Key
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// User registration
export const registerUser = [
  body('username').isString().notEmpty(),
  body('password').isString().notEmpty(),
  body('email').isEmail(),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password, email, region } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);

    try {
      const client = await pool.connect();
      const result = await client.query(
        'INSERT INTO Users (username, password_hash, email, region) VALUES ($1, $2, $3, $4) RETURNING id',
        [username, passwordHash, email, region]
      );
      client.release();

      const token = jwt.sign({ userId: result.rows[0].id }, JWT_SECRET, { expiresIn: '1h' });
      res.status(201).json({ token });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
];

// User login
export const loginUser = [
  body('email').isEmail(),
  body('password').isString().notEmpty(),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
      const client = await pool.connect();
      const result = await client.query(
        'SELECT id, password_hash FROM Users WHERE email = $1',
        [email]
      );
      client.release();

      if (result.rows.length === 0 || !(await bcrypt.compare(password, result.rows[0].password_hash))) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign({ userId: result.rows[0].id }, JWT_SECRET, { expiresIn: '1h' });
      res.json({ token });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
];

// Get user profile
export const getUserProfile = [
  param('id').isInt().toInt(),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const userId = req.params.id;

    try {
      const client = await pool.connect();
      const result = await client.query('SELECT id, username, email, region FROM Users WHERE id = $1', [userId]);
      client.release();

      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.json(result.rows[0]);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
];

// Error handling middleware
export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
};
