import { NextApiRequest, NextApiResponse } from 'next';
import { getUserProfile } from '../../services/userService';

export default async (req: NextApiRequest, res: NextApiResponse) => {
  const { method, query } = req;

  switch (method) {
    case 'GET':
      try {
        const user = await getUserProfile(query.id as string);
        res.status(200).json(user);
      } catch (error) {
        res.status(404).json({ error: 'User not found' });
      }
      break;
    default:
      res.setHeader('Allow', ['GET']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
};