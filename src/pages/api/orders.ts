import { NextApiRequest, NextApiResponse } from 'next';
import { getOrders, getOrderById } from '../../services/orderService';

export default async (req: NextApiRequest, res: NextApiResponse) => {
  const { method, query } = req;

  switch (method) {
    case 'GET':
      if (query.id) {
        try {
          const order = await getOrderById(query.id as string);
          res.status(200).json(order);
        } catch (error) {
          res.status(404).json({ error: 'Order not found' });
        }
      } else {
        try {
          const orders = await getOrders();
          res.status(200).json(orders);
        } catch (error) {
          res.status(500).json({ error: 'Failed to retrieve orders' });
        }
      }
      break;
    default:
      res.setHeader('Allow', ['GET']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
};