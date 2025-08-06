import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { getUsers, moderateContent, getReportedContent } from '../controllers/adminController';
import { isAdmin } from '../middleware/authMiddleware';
import { logger } from '../middleware/logger';

const router = express.Router();

// Middleware for checking admin authorization
const adminAuth = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers['authorization'];
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  jwt.verify(token, process.env.JWT_SECRET as string, (err, decoded: any) => {
    if (err || !decoded.isAdmin) {
      return res.status(403).json({ error: 'Not authorized as admin' });
    }
    next();
  });
};

// Route to get all users with pagination
router.get('/users', adminAuth, [
  param('page').isInt().optional(),
  param('limit').isInt().optional()
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { page = 1, limit = 10 } = req.query;
    const users = await getUsers(Number(page), Number(limit));
    res.json(users);
  } catch (error) {
    logger.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Route to get reported content for moderation
router.get('/reported-content', adminAuth, async (req: Request, res: Response) => {
  try {
    const reportedContent = await getReportedContent();
    res.json(reportedContent);
  } catch (error) {
    logger.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Route to moderate content
router.post('/moderate', adminAuth, [
  body('contentId').isInt(),
  body('action').isIn(['approve', 'reject'])
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { contentId, action } = req.body;
    const result = await moderateContent(contentId, action);
    res.status(200).json(result);
  } catch (error) {
    logger.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
