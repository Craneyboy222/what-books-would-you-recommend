import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { Order, OrderStatus } from '../types/orderTypes';
import logger from '../utils/logger';
import { validateOrderRequest } from '../validators/orderValidator';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

// Secret key for JWT
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';

// Order service class
class OrderService {
  // Create a new order
  async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, items, totalAmount } = req.body;

      // Validate request
      const { error } = validateOrderRequest(req.body);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      // Check if user is authenticated
      const token = req.header('Authorization')?.replace('Bearer ', '');
      if (!token) {
        return res.status(401).json({ error: 'Access denied. No token provided.' });
      }

      const decoded = jwt.verify(token, JWT_SECRET);
      if (decoded.id !== userId) {
        return res.status(403).json({ error: 'Forbidden. Invalid user.' });
      }

      const client = await pool.connect();
      try {
        const result = await client.query(
          'INSERT INTO Orders (user_id, items, total_amount, status) VALUES ($1, $2, $3, $4) RETURNING *',
          [userId, JSON.stringify(items), totalAmount, OrderStatus.PENDING]
        );

        logger.info(`Order created: ${result.rows[0].id}`);
        res.status(201).json(result.rows[0]);
      } finally {
        client.release();
      }
    } catch (error) {
      logger.error('Error creating order', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Get order by ID
  async getOrderById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      const client = await pool.connect();
      try {
        const result = await client.query('SELECT * FROM Orders WHERE id = $1', [id]);

        if (result.rows.length === 0) {
          return res.status(404).json({ error: 'Order not found' });
        }

        res.json(result.rows[0]);
      } finally {
        client.release();
      }
    } catch (error) {
      logger.error('Error fetching order', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export default new OrderService();