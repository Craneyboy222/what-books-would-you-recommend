import { Request, Response } from 'express';
import { UserService } from '../services/userService';
import { validationResult } from 'express-validator';

class UserController {
  async getUserProfile(req: Request, res: Response) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const userId = req.params.id;
      const userProfile = await UserService.getUserProfile(userId);
      res.json(userProfile);
    } catch (error) {
      console.error(`Error getting user profile: ${error}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const userController = new UserController();