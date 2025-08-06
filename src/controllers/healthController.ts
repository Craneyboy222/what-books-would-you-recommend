import { Request, Response } from 'express';

class HealthController {
  healthCheck(req: Request, res: Response) {
    res.json({ status: 'OK' });
  }
}

export const healthController = new HealthController();