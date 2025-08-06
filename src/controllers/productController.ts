import { Request, Response } from 'express';
import { ProductService } from '../services/productService';
import { validationResult } from 'express-validator';

class ProductController {
  async getQuestions(req: Request, res: Response) {
    try {
      const questions = await ProductService.getQuestions();
      res.json(questions);
    } catch (error) {
      console.error(`Error getting questions: ${error}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async submitQuestion(req: Request, res: Response) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const { userId, content } = req.body;
      const question = await ProductService.submitQuestion({ userId, content });
      res.status(201).json(question);
    } catch (error) {
      console.error(`Error submitting question: ${error}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const productController = new ProductController();