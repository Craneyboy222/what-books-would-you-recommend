import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Request, Response } from 'express';
import { Pool } from 'pg';
import { body, validationResult } from 'express-validator';

type User = {
  id: number;
  username: string;
  password_hash: string;
  email: string;
  region: string;
};

const pool = new Pool();

class UserService {
  static async register(req: Request, res: Response) {
    await body('username').isString().isLength({ min: 3 }).run(req);
    await body('email').isEmail().run(req);
    await body('password').isString().isLength({ min: 6 }).run(req);

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password, email, region } = req.body;

    try {
      const client = await pool.connect();

      const salt = await bcrypt.genSalt(10);
      const password_hash = await bcrypt.hash(password, salt);

      const result = await client.query(
        'INSERT INTO Users (username, password_hash, email, region) VALUES ($1, $2, $3, $4) RETURNING id',
        [username, password_hash, email, region]
      );

      client.release();

      const token = jwt.sign({ id: result.rows[0].id }, process.env.JWT_SECRET!, {
        expiresIn: '1h'
      });

      return res.status(201).json({ token });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async login(req: Request, res: Response) {
    await body('username').isString().run(req);
    await body('password').isString().run(req);

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password } = req.body;

    try {
      const client = await pool.connect();

      const result = await client.query('SELECT * FROM Users WHERE username = $1', [username]);

      client.release();

      if (result.rows.length === 0) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const user: User = result.rows[0];

      const isMatch = await bcrypt.compare(password, user.password_hash);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET!, {
        expiresIn: '1h'
      });

      return res.status(200).json({ token });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async getUserProfile(req: Request, res: Response) {
    const userId = req.params.id;

    try {
      const client = await pool.connect();

      const result = await client.query('SELECT id, username, email, region FROM Users WHERE id = $1', [userId]);

      client.release();

      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'User not found' });
      }

      const userProfile = result.rows[0];

      return res.status(200).json(userProfile);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
}

export default UserService;