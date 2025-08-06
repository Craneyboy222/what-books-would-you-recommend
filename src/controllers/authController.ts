import { Request, Response } from 'express';
import { AuthService } from '../services/authService';
import { validationResult } from 'express-validator';

class AuthController {
  async register(req: Request, res: Response) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const { username, password, email, region } = req.body;
      const user = await AuthService.register({ username, password, email, region });
      res.status(201).json(user);
    } catch (error) {
      console.error(`Error registering user: ${error}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const { email, password } = req.body;
      const token = await AuthService.login({ email, password });
      res.json({ token });
    } catch (error) {
      console.error(`Error logging in: ${error}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const authController = new AuthController();