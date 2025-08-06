import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { validateRegisterInput, validateLoginInput } from '../validators/authValidators';
import { User } from '../types';

const pool = new Pool();
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
const TOKEN_EXPIRY = '1h';

// Register a new user
export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error } = validateRegisterInput(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { username, email, password, region } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query('INSERT INTO Users (username, email, password_hash, region) VALUES ($1, $2, $3, $4) RETURNING id, username, email, region', [username, email, hashedPassword, region]);

    const user: User = result.rows[0];

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });

    res.status(201).json({ token, user });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Authenticate a user
export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error } = validateLoginInput(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { email, password } = req.body;

    const result = await pool.query('SELECT * FROM Users WHERE email = $1', [email]);

    if (result.rows.length === 0) return res.status(401).json({ error: 'Invalid email or password' });

    const user: User = result.rows[0];

    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword) return res.status(401).json({ error: 'Invalid email or password' });

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });

    res.json({ token, user: { id: user.id, username: user.username, email: user.email, region: user.region } });
  } catch (error) {
    console.error('Error logging in user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Middleware to verify token
export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Access token missing' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });

    req.user = user;
    next();
  });
};