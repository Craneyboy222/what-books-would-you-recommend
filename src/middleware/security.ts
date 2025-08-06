
import { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import cors from 'cors';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcrypt';
import express from 'express';

const app = express();

// Rate Limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests, please try again later.',
});
app.use('/api/', apiLimiter);

// Security Headers
app.use(helmet());

// CORS Configuration
app.use(cors({
  origin: 'https://your-allowed-origin.com',
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true
}));

// Input Validation
export const validateInput = [
  body('username').isString().isLength({ min: 3 }),
  body('email').isEmail(),
  body('password').isString().isLength({ min: 8 }),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// Password Hashing
export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
};

// Audit Logging
app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(`Security Audit: ${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
});

// Session Management
app.use((req: Request, res: Response, next: NextFunction) => {
  req.session.cookie.maxAge = 30 * 60 * 1000; // 30 minutes
  req.session.cookie.httpOnly = true;
  next();
});

// DDoS Protection middleware placeholder (using external service or further configuration needed)
