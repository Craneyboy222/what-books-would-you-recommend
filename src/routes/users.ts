import express, { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { Pool } from 'pg';
import { authenticateJWT } from '../middleware/authenticateJWT';
import { logger } from '../middleware/logger';
import { User } from '../types/User';

const router = express.Router();
const pool = new Pool();

// Helper function to create JWT
const createToken = (user: User) => {
  const payload = { id: user.id, username: user.username, region: user.region };
  return jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: '1h' });
};

// Register a new user
router.post(
  '/register',
  [
    body('username').isLength({ min: 3 }),
    body('email').isEmail(),
    body('password').isLength({ min: 6 })
  ],
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { username, email, password, region } = req.body;
      const hashedPassword = await bcrypt.hash(password, 10);

      const result = await pool.query(
        'INSERT INTO Users (username, email, password_hash, region) VALUES ($1, $2, $3, $4) RETURNING *',
        [username, email, hashedPassword, region]
      );

      const user = result.rows[0];
      const token = createToken(user);

      res.status(201).json({ token, user: { id: user.id, username: user.username, email: user.email, region: user.region } });
    } catch (error) {
      logger.error(error);
      next(error);
    }
  }
);

// Login a user
router.post(
  '/login',
  [
    body('email').isEmail(),
    body('password').isLength({ min: 6 })
  ],
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, password } = req.body;
      const result = await pool.query('SELECT * FROM Users WHERE email = $1', [email]);
      const user = result.rows[0];

      if (!user || !(await bcrypt.compare(password, user.password_hash))) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      const token = createToken(user);
      res.json({ token, user: { id: user.id, username: user.username, email: user.email, region: user.region } });
    } catch (error) {
      logger.error(error);
      next(error);
    }
  }
);

// Get user profile
router.get(
  '/:id',
  authenticateJWT,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const result = await pool.query('SELECT id, username, email, region FROM Users WHERE id = $1', [id]);
      const user = result.rows[0];

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json(user);
    } catch (error) {
      logger.error(error);
      next(error);
    }
  }
);

export default router;
