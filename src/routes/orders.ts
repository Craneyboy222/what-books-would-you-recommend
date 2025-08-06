import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateUser, authorizeUser } from '../middlewares/auth';
import { createOrder, getOrder, updateOrder, deleteOrder } from '../controllers/orderController';
import { Order } from '../models/Order';

const router = express.Router();

// Validation Error Handler
const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Create a new order
router.post(
  '/',
  authenticateUser,
  [
    body('productId').isInt({ gt: 0 }).withMessage('Product ID must be a positive integer'),
    body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
    body('userId').isInt({ gt: 0 }).withMessage('User ID must be a positive integer')
  ],
  handleValidationErrors,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { productId, quantity, userId } = req.body;
      const order = await createOrder(productId, quantity, userId);
      res.status(201).json(order);
    } catch (error) {
      next(error);
    }
  }
);

// Get order by ID
router.get(
  '/:orderId',
  authenticateUser,
  [
    param('orderId').isInt({ gt: 0 }).withMessage('Order ID must be a positive integer')
  ],
  handleValidationErrors,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { orderId } = req.params;
      const order = await getOrder(parseInt(orderId));
      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }
      res.json(order);
    } catch (error) {
      next(error);
    }
  }
);

// Update an existing order
router.put(
  '/:orderId',
  authenticateUser,
  authorizeUser,
  [
    param('orderId').isInt({ gt: 0 }).withMessage('Order ID must be a positive integer'),
    body('productId').optional().isInt({ gt: 0 }).withMessage('Product ID must be a positive integer'),
    body('quantity').optional().isInt({ gt: 0 }).withMessage('Quantity must be a positive integer')
  ],
  handleValidationErrors,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { orderId } = req.params;
      const updates = req.body;
      const updatedOrder = await updateOrder(parseInt(orderId), updates);
      if (!updatedOrder) {
        return res.status(404).json({ message: 'Order not found or no changes made' });
      }
      res.json(updatedOrder);
    } catch (error) {
      next(error);
    }
  }
);

// Delete an order
router.delete(
  '/:orderId',
  authenticateUser,
  authorizeUser,
  [
    param('orderId').isInt({ gt: 0 }).withMessage('Order ID must be a positive integer')
  ],
  handleValidationErrors,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { orderId } = req.params;
      const deleted = await deleteOrder(parseInt(orderId));
      if (!deleted) {
        return res.status(404).json({ message: 'Order not found' });
      }
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

export default router;
