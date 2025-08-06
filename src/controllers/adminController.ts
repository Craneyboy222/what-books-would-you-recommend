import { Request, Response } from 'express';
import { AdminService } from '../services/adminService';

class AdminController {
  async getDashboard(req: Request, res: Response) {
    try {
      const dashboardData = await AdminService.getDashboardData();
      res.json(dashboardData);
    } catch (error) {
      console.error(`Error getting admin dashboard: ${error}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const adminController = new AdminController();