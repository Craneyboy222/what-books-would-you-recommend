import { NextApiRequest, NextApiResponse } from 'next';
import { getAdminDashboardData } from '../../services/adminService';

export default async (req: NextApiRequest, res: NextApiResponse) => {
  const { method } = req;

  switch (method) {
    case 'GET':
      try {
        const data = await getAdminDashboardData();
        res.status(200).json(data);
      } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve admin data' });
      }
      break;
    default:
      res.setHeader('Allow', ['GET']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
};