import { NextApiRequest, NextApiResponse } from 'next';
import { authenticateUser, registerUser } from '../../services/authService';

export default async (req: NextApiRequest, res: NextApiResponse) => {
  const { method } = req;

  switch (method) {
    case 'POST':
      if (req.url?.includes('/register')) {
        try {
          const user = await registerUser(req.body);
          res.status(201).json(user);
        } catch (error) {
          res.status(500).json({ error: 'Registration failed' });
        }
      } else if (req.url?.includes('/login')) {
        try {
          const token = await authenticateUser(req.body);
          res.status(200).json(token);
        } catch (error) {
          res.status(401).json({ error: 'Authentication failed' });
        }
      }
      break;
    default:
      res.setHeader('Allow', ['POST']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
};