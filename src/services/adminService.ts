import { Request, Response, NextFunction } from 'express';
import { User } from '../models/user';

/**
 * Admin service for role-based access control and content moderation.
 */
class AdminService {
  /**
   * Middleware to check if the user has admin privileges.
   * @param req Express request object
   * @param res Express response object
   * @param next Next middleware function
   */
  async checkAdmin(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user.id;
      const user = await User.findById(userId);
      if (user && user.role === 'admin') {
        next();
      } else {
        res.status(403).json({ message: 'Access denied' });
      }
    } catch (error) {
      console.error('Admin check error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  /**
   * Function to list all reported content for review.
   */
  async getReportedContent(req: Request, res: Response) {
    try {
      // Fetch reported content logic here
      res.status(200).json({ data: [] });
    } catch (error) {
      console.error('Error fetching reported content:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

export default new AdminService();