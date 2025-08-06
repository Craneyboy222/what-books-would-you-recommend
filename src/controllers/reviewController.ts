import { Request, Response } from 'express';
import { ReviewService } from '../services/reviewService';
import { validationResult } from 'express-validator';

class ReviewController {
  async submitAnswer(req: Request, res: Response) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const { questionId, userId, content } = req.body;
      const answer = await ReviewService.submitAnswer({ questionId, userId, content });
      res.status(201).json(answer);
    } catch (error) {
      console.error(`Error submitting answer: ${error}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async voteAnswer(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const vote = await ReviewService.voteAnswer(id);
      res.json(vote);
    } catch (error) {
      console.error(`Error voting answer: ${error}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async submitComment(req: Request, res: Response) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const { answerId, userId, content } = req.body;
      const comment = await ReviewService.submitComment({ answerId, userId, content });
      res.status(201).json(comment);
    } catch (error) {
      console.error(`Error submitting comment: ${error}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const reviewController = new ReviewController();