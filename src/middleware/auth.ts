import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';

// Environment variables
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';

// Error handling utility
function handleError(res: Response, message: string, code: number) {
  res.status(code).json({ error: message });
}

// Request validation
export const validateAuth = [
  body('username').isString().withMessage('Username must be a string'),
  body('password').isString().withMessage('Password must be a string'),
];

// Authentication middleware
export const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return handleError(res, 'Authorization header is missing or malformed', 401);
  }

  const token = authHeader.split(' ')[1];

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return handleError(res, 'Token verification failed', 403);
    }

    req.user = user;
    next();
  });
};

// User registration and login
export const registerUser = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, password } = req.body;

  // Assume createUser is a function that creates a user in the database
  try {
    const newUser = await createUser(username, password);
    res.status(201).json({ userId: newUser.id });
  } catch (error) {
    console.error('User registration error:', error);
    handleError(res, 'User registration failed', 500);
  }
};

export const loginUser = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, password } = req.body;

  // Assume authenticateUser is a function that verifies user credentials
  try {
    const user = await authenticateUser(username, password);

    if (!user) {
      return handleError(res, 'Invalid username or password', 401);
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
  } catch (error) {
    console.error('User login error:', error);
    handleError(res, 'User login failed', 500);
  }
};
