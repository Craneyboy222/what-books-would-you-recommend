/* Product management routes */

import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyToken, isAdmin } from '../middleware/auth';
import { ProductController } from '../controllers/ProductController';
import { logger } from '../middleware/logger';

const router = express.Router();

// Middleware for validating request
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Route to get all products
router.get('/', verifyToken, async (req: Request, res: Response) => {
  try {
    const products = await ProductController.getAllProducts();
    res.status(200).json(products);
  } catch (error) {
    logger.error(error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

// Route to get a specific product by ID
router.get('/:id', [
  verifyToken,
  param('id').isInt().withMessage('Product ID must be an integer'),
  validateRequest
], async (req: Request, res: Response) => {
  try {
    const product = await ProductController.getProductById(parseInt(req.params.id));
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json(product);
  } catch (error) {
    logger.error(error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

// Route to create a new product
router.post('/', [
  verifyToken,
  isAdmin,
  body('name').isString().withMessage('Name is required'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
  body('description').optional().isString(),
  validateRequest
], async (req: Request, res: Response) => {
  try {
    const newProduct = await ProductController.createProduct(req.body);
    res.status(201).json(newProduct);
  } catch (error) {
    logger.error(error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

// Route to update a product
router.put('/:id', [
  verifyToken,
  isAdmin,
  param('id').isInt().withMessage('Product ID must be an integer'),
  body('name').optional().isString(),
  body('price').optional().isFloat({ gt: 0 }),
  body('description').optional().isString(),
  validateRequest
], async (req: Request, res: Response) => {
  try {
    const updatedProduct = await ProductController.updateProduct(parseInt(req.params.id), req.body);
    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json(updatedProduct);
  } catch (error) {
    logger.error(error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

// Route to delete a product
router.delete('/:id', [
  verifyToken,
  isAdmin,
  param('id').isInt().withMessage('Product ID must be an integer'),
  validateRequest
], async (req: Request, res: Response) => {
  try {
    const deleted = await ProductController.deleteProduct(parseInt(req.params.id));
    if (!deleted) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(204).send();
  } catch (error) {
    logger.error(error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

export default router;
