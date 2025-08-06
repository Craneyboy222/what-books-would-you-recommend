
import { Request, Response, NextFunction } from 'express';

const rolesPermissions = {
  user: ['read_questions', 'submit_answers', 'comment', 'vote'],
  admin: ['read_questions', 'submit_answers', 'comment', 'vote', 'moderate_content', 'manage_users'],
};

export const checkRole = (requiredRole: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user?.role;
    if (!userRole) {
      return res.status(403).json({ message: 'Access Denied: No Role' });
    }

    if (!rolesPermissions[userRole] || !rolesPermissions[userRole].includes(requiredRole)) {
      return res.status(403).json({ message: 'Access Denied: Insufficient Permissions' });
    }

    next();
  };
};
