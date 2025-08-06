import { Request, Response } from 'express';
import { CategoryService } from '../services/categoryService';
import { validationResult } from 'express-validator';

class CategoryController {
  async searchBooks(req: Request, res: Response) {
    try {
      const { query } = req.query;
      const results = await CategoryService.searchBooks(query);
      res.json(results);
    } catch (error) {
      console.error(`Error searching books: ${error}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const categoryController = new CategoryController();