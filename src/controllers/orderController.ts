import { Request, Response } from 'express';
import { OrderService } from '../services/orderService';
import { validationResult } from 'express-validator';

class OrderController {
  async getRecommendations(req: Request, res: Response) {
    try {
      const userId = req.user.id;
      const recommendations = await OrderService.getRecommendations(userId);
      res.json(recommendations);
    } catch (error) {
      console.error(`Error getting recommendations: ${error}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const orderController = new OrderController();